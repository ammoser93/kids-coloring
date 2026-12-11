import { hexToRgb } from './palette.js';

const CANVAS_W = 1000;
const CANVAS_H = 800;
const MAX_UNDO = 20;

// Thresholds for turning crisp black SVG outlines into a transparent line layer + region map
const WALL_LUMINANCE = 195;
const INK_R = 43;
const INK_G = 34;
const INK_B = 54;

export class ColoringEngine {
  constructor(paintCanvas, lineCanvas) {
    this.paintCanvas = paintCanvas;
    this.lineCanvas = lineCanvas;
    this.paintCanvas.width = CANVAS_W;
    this.paintCanvas.height = CANVAS_H;
    this.lineCanvas.width = CANVAS_W;
    this.lineCanvas.height = CANVAS_H;

    this.paintCtx = paintCanvas.getContext('2d', { willReadFrequently: true });
    this.lineCtx = lineCanvas.getContext('2d', { willReadFrequently: true });

    // Precomputed per-page region data (also enables future Stay-Inside-the-Lines & Color-by-Number!)
    this.regionMap = new Int32Array(CANVAS_W * CANVAS_H);
    this.regionBounds = []; // regionBounds[id] = [minX, minY, maxX, maxY]

    this.undoStack = [];
    this.redoStack = [];
    this.onHistoryChange = null;
  }

  async loadSvgPage(svgMarkup) {
    // Rasterize SVG onto an offscreen canvas with a solid white backdrop
    const offscreen = document.createElement('canvas');
    offscreen.width = CANVAS_W;
    offscreen.height = CANVAS_H;
    const offCtx = offscreen.getContext('2d', { willReadFrequently: true });
    offCtx.fillStyle = '#ffffff';
    offCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    const img = await this._svgToImage(svgMarkup);
    offCtx.drawImage(img, 0, 0, CANVAS_W, CANVAS_H);

    const src = offCtx.getImageData(0, 0, CANVAS_W, CANVAS_H);
    const srcData = src.data;

    // 1. Build crisp transparent line-art layer (white -> alpha 0, dark lines -> crisp smooth ink)
    const lineImg = this.lineCtx.createImageData(CANVAS_W, CANVAS_H);
    const lineData = lineImg.data;

    // 2. Mark paintable pixels vs outline walls
    const total = CANVAS_W * CANVAS_H;
    const paintable = new Uint8Array(total);

    for (let i = 0; i < total; i++) {
      const p = i * 4;
      const r = srcData[p];
      const g = srcData[p + 1];
      const b = srcData[p + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;

      if (lum > 248) {
        lineData[p + 3] = 0;
      } else {
        const alpha = Math.max(0, Math.min(255, Math.round(((255 - lum) / 216) * 255)));
        lineData[p] = INK_R;
        lineData[p + 1] = INK_G;
        lineData[p + 2] = INK_B;
        lineData[p + 3] = alpha;
      }

      if (lum >= WALL_LUMINANCE) {
        paintable[i] = 1;
      }
    }

    this.lineCtx.putImageData(lineImg, 0, 0);

    // 3. Connected-components BFS to give every enclosed area a unique region ID
    this._buildRegionMap(paintable);

    // 4. Reset paint canvas to crisp white & initialize history
    this.paintCtx.fillStyle = '#ffffff';
    this.paintCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    this.undoStack = [this.paintCtx.getImageData(0, 0, CANVAS_W, CANVAS_H)];
    this.redoStack = [];
    this._notifyHistory();
  }

  _svgToImage(svgMarkup) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => resolve(img);
      img.onerror = (err) => reject(err);
      img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`;
    });
  }

  _buildRegionMap(paintable) {
    const map = this.regionMap;
    map.fill(0);
    this.regionBounds = [null]; // 1-indexed

    const queue = new Int32Array(CANVAS_W * CANVAS_H);
    let nextRegionId = 1;

    for (let start = 0; start < map.length; start++) {
      if (!paintable[start] || map[start] !== 0) continue;

      const id = nextRegionId++;
      let head = 0;
      let tail = 0;
      queue[tail++] = start;
      map[start] = id;

      let minX = start % CANVAS_W;
      let maxX = minX;
      let minY = (start / CANVAS_W) | 0;
      let maxY = minY;

      while (head < tail) {
        const idx = queue[head++];
        const x = idx % CANVAS_W;
        const y = (idx / CANVAS_W) | 0;

        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;

        if (x > 0) {
          const left = idx - 1;
          if (paintable[left] && map[left] === 0) {
            map[left] = id;
            queue[tail++] = left;
          }
        }
        if (x < CANVAS_W - 1) {
          const right = idx + 1;
          if (paintable[right] && map[right] === 0) {
            map[right] = id;
            queue[tail++] = right;
          }
        }
        if (y > 0) {
          const up = idx - CANVAS_W;
          if (paintable[up] && map[up] === 0) {
            map[up] = id;
            queue[tail++] = up;
          }
        }
        if (y < CANVAS_H - 1) {
          const down = idx + CANVAS_W;
          if (paintable[down] && map[down] === 0) {
            map[down] = id;
            queue[tail++] = down;
          }
        }
      }

      this.regionBounds[id] = [minX, minY, maxX, maxY];
    }
  }

  // Convert pointer client coordinates to internal 1000x800 coordinates
  clientToCanvas(clientX, clientY) {
    const rect = this.paintCanvas.getBoundingClientRect();
    const x = Math.floor(((clientX - rect.left) / rect.width) * CANVAS_W);
    const y = Math.floor(((clientY - rect.top) / rect.height) * CANVAS_H);
    return {
      x: Math.max(0, Math.min(CANVAS_W - 1, x)),
      y: Math.max(0, Math.min(CANVAS_H - 1, y))
    };
  }

  // Find region at (x, y); if a little finger taps right on a black outline, snap to nearest region within 12px
  getRegionAt(x, y) {
    const direct = this.regionMap[y * CANVAS_W + x];
    if (direct > 0) return direct;

    for (let r = 1; r <= 12; r++) {
      for (let dy = -r; dy <= r; dy++) {
        const ny = y + dy;
        if (ny < 0 || ny >= CANVAS_H) continue;
        for (let dx = -r; dx <= r; dx++) {
          if (Math.abs(dx) !== r && Math.abs(dy) !== r) continue;
          const nx = x + dx;
          if (nx < 0 || nx >= CANVAS_W) continue;
          const hit = this.regionMap[ny * CANVAS_W + nx];
          if (hit > 0) return hit;
        }
      }
    }
    return 0;
  }

  // Instant, zero-halo tap-to-fill for the region at (x, y)
  fillAt(x, y, hexColor) {
    const regionId = this.getRegionAt(x, y);
    if (!regionId) return false;

    const bounds = this.regionBounds[regionId];
    if (!bounds) return false;

    const [minX, minY, maxX, maxY] = bounds;
    const pad = 2; // Bleed 2px under the 10px black outline so there is ZERO white halo
    const bx0 = Math.max(0, minX - pad);
    const by0 = Math.max(0, minY - pad);
    const bx1 = Math.min(CANVAS_W - 1, maxX + pad);
    const by1 = Math.min(CANVAS_H - 1, maxY + pad);
    const bw = bx1 - bx0 + 1;
    const bh = by1 - by0 + 1;

    const [tr, tg, tb] = hexToRgb(hexColor);
    const imgData = this.paintCtx.getImageData(bx0, by0, bw, bh);
    const data = imgData.data;
    const map = this.regionMap;

    let changed = false;

    for (let yPos = minY; yPos <= maxY; yPos++) {
      const rowOffset = yPos * CANVAS_W;
      for (let xPos = minX; xPos <= maxX; xPos++) {
        const idx = rowOffset + xPos;
        if (map[idx] !== regionId) continue;

        const lp = ((yPos - by0) * bw + (xPos - bx0)) * 4;
        if (data[lp] !== tr || data[lp + 1] !== tg || data[lp + 2] !== tb) {
          changed = true;
        }
        data[lp] = tr;
        data[lp + 1] = tg;
        data[lp + 2] = tb;
        data[lp + 3] = 255;

        // Tuck color 2px into adjacent outline pixels (safely hidden under lineCanvas)
        for (let dy = -2; dy <= 2; dy++) {
          const ny = yPos + dy;
          if (ny < by0 || ny > by1) continue;
          const nRow = ny * CANVAS_W;
          for (let dx = -2; dx <= 2; dx++) {
            if (dx === 0 && dy === 0) continue;
            if (Math.abs(dx) + Math.abs(dy) > 3) continue;
            const nx = xPos + dx;
            if (nx < bx0 || nx > bx1) continue;
            if (map[nRow + nx] === 0) {
              const np = ((ny - by0) * bw + (nx - bx0)) * 4;
              data[np] = tr;
              data[np + 1] = tg;
              data[np + 2] = tb;
              data[np + 3] = 255;
            }
          }
        }
      }
    }

    if (!changed) return false;

    this.paintCtx.putImageData(imgData, bx0, by0);
    this._pushHistory();
    return true;
  }

  clear() {
    this.paintCtx.fillStyle = '#ffffff';
    this.paintCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    this._pushHistory();
  }

  undo() {
    if (this.undoStack.length <= 1) return false;
    const current = this.undoStack.pop();
    this.redoStack.push(current);
    const previous = this.undoStack[this.undoStack.length - 1];
    this.paintCtx.putImageData(previous, 0, 0);
    this._notifyHistory();
    return true;
  }

  redo() {
    if (this.redoStack.length === 0) return false;
    const next = this.redoStack.pop();
    this.undoStack.push(next);
    this.paintCtx.putImageData(next, 0, 0);
    this._notifyHistory();
    return true;
  }

  canUndo() {
    return this.undoStack.length > 1;
  }

  canRedo() {
    return this.redoStack.length > 0;
  }

  _pushHistory() {
    const snapshot = this.paintCtx.getImageData(0, 0, CANVAS_W, CANVAS_H);
    this.undoStack.push(snapshot);
    if (this.undoStack.length > MAX_UNDO) {
      this.undoStack.shift();
    }
    this.redoStack = [];
    this._notifyHistory();
  }

  _notifyHistory() {
    if (typeof this.onHistoryChange === 'function') {
      this.onHistoryChange({
        canUndo: this.canUndo(),
        canRedo: this.canRedo()
      });
    }
  }
}
