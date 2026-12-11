import { hexToRgb, getFillStyleForSwatch } from './palette.js';

const CANVAS_W = 1000;
const CANVAS_H = 800;
const MAX_UNDO = 20;

const WALL_LUMINANCE = 195;
const INK_R = 43;
const INK_G = 34;
const INK_B = 54;
const GLOW_BG = '#0d0a1f';

const BRUSH_SIZES = {
  sm: 14,
  md: 28,
  lg: 48
};

const STICKER_SIZES = {
  sm: 68,
  md: 102,
  lg: 142
};

export class ColoringEngine {
  constructor(paintCanvas, lineCanvas, overlayCanvas) {
    this.paintCanvas = paintCanvas;
    this.lineCanvas = lineCanvas;
    this.overlayCanvas = overlayCanvas;

    [paintCanvas, lineCanvas, overlayCanvas].forEach((c) => {
      c.width = CANVAS_W;
      c.height = CANVAS_H;
    });

    this.paintCtx = paintCanvas.getContext('2d', { willReadFrequently: true });
    this.lineCtx = lineCanvas.getContext('2d', { willReadFrequently: true });
    this.overlayCtx = overlayCanvas.getContext('2d');

    // Offscreen compositing buffers for GPU-fast Stay-Inside-the-Lines & Pattern/Glitter fills
    this.baseCanvas = document.createElement('canvas');
    this.strokeCanvas = document.createElement('canvas');
    this.maskCanvas = document.createElement('canvas');
    this.tempCanvas = document.createElement('canvas');
    [this.baseCanvas, this.strokeCanvas, this.maskCanvas, this.tempCanvas].forEach((c) => {
      c.width = CANVAS_W;
      c.height = CANVAS_H;
    });
    this.baseCtx = this.baseCanvas.getContext('2d');
    this.strokeCtx = this.strokeCanvas.getContext('2d');
    this.maskCtx = this.maskCanvas.getContext('2d');
    this.tempCtx = this.tempCanvas.getContext('2d');

    this.mode = 'coloring'; // 'coloring' | 'colorByNumber' | 'blank' | 'glow'
    this.regionMap = new Int32Array(CANVAS_W * CANVAS_H);
    this.regionBounds = [];
    this.hasLineArt = false;

    // Color-by-Number state
    this.cbnTargets = new Map(); // regionId -> { num, x, y, filled }
    this.cbnActiveNum = 1;
    this.cbnCompleted = false;

    // Active stroke state
    this.isDrawing = false;
    this.lastPt = null;
    this.activeRegionId = 0;
    this.activeMaskBounds = null;
    this.rainbowHue = 0;

    // History
    this.undoStack = [];
    this.redoStack = [];
    this.onHistoryChange = null;
    this.onChange = null;
  }

  getBackgroundHex() {
    return this.mode === 'glow' ? GLOW_BG : '#ffffff';
  }

  async loadColoringPage(svgMarkup, savedPaintUrl = null) {
    this.mode = 'coloring';
    this.hasLineArt = true;
    this.cbnTargets.clear();
    this.overlayCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);

    await this._rasterizeSvgToLineAndRegions(svgMarkup);
    await this._resetCanvas(savedPaintUrl);
  }

  async loadColorByNumberPage(page, savedPaintUrl = null) {
    this.mode = 'colorByNumber';
    this.hasLineArt = true;
    this.cbnTargets.clear();
    this.cbnCompleted = false;
    this.cbnActiveNum = page.palette[0]?.num ?? 1;

    await this._rasterizeSvgToLineAndRegions(page.svg);

    for (const t of page.targets) {
      const regionId = this.getRegionAt(t.x, t.y);
      if (regionId > 0 && !this.cbnTargets.has(regionId)) {
        this.cbnTargets.set(regionId, { num: t.num, x: t.x, y: t.y, filled: false });
      }
    }

    await this._resetCanvas(savedPaintUrl);
    if (savedPaintUrl) {
      this._detectFilledCbnTargets();
    }
    this.renderColorByNumberOverlay();
  }

  async loadBlankCanvas(mode = 'blank', savedPaintUrl = null) {
    this.mode = mode; // 'blank' | 'glow'
    this.hasLineArt = false;
    this.cbnTargets.clear();
    this.regionMap.fill(1);
    this.regionBounds = [null, [0, 0, CANVAS_W - 1, CANVAS_H - 1]];
    this.lineCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
    this.overlayCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);

    await this._resetCanvas(savedPaintUrl);
  }

  async _resetCanvas(savedPaintUrl = null) {
    this.paintCtx.fillStyle = this.getBackgroundHex();
    this.paintCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    if (savedPaintUrl) {
      try {
        const img = await this._loadImage(savedPaintUrl);
        this.paintCtx.drawImage(img, 0, 0, CANVAS_W, CANVAS_H);
      } catch {
        // Ignore corrupted saved draft
      }
    }

    this.undoStack = [this.paintCtx.getImageData(0, 0, CANVAS_W, CANVAS_H)];
    this.redoStack = [];
    this._notifyHistory();
  }

  async _rasterizeSvgToLineAndRegions(svgMarkup) {
    const offscreen = document.createElement('canvas');
    offscreen.width = CANVAS_W;
    offscreen.height = CANVAS_H;
    const offCtx = offscreen.getContext('2d', { willReadFrequently: true });
    offCtx.fillStyle = '#ffffff';
    offCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    const img = await this._loadImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`);
    offCtx.drawImage(img, 0, 0, CANVAS_W, CANVAS_H);

    const srcData = offCtx.getImageData(0, 0, CANVAS_W, CANVAS_H).data;
    const lineImg = this.lineCtx.createImageData(CANVAS_W, CANVAS_H);
    const lineData = lineImg.data;
    const total = CANVAS_W * CANVAS_H;
    const paintable = new Uint8Array(total);

    for (let i = 0; i < total; i++) {
      const p = i * 4;
      const lum = 0.299 * srcData[p] + 0.587 * srcData[p + 1] + 0.114 * srcData[p + 2];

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
    this._buildRegionMap(paintable);
  }

  _loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => resolve(img);
      img.onerror = (err) => reject(err);
      img.src = src;
    });
  }

  _buildRegionMap(paintable) {
    const map = this.regionMap;
    map.fill(0);
    this.regionBounds = [null];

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

        if (x > 0 && paintable[idx - 1] && map[idx - 1] === 0) {
          map[idx - 1] = id;
          queue[tail++] = idx - 1;
        }
        if (x < CANVAS_W - 1 && paintable[idx + 1] && map[idx + 1] === 0) {
          map[idx + 1] = id;
          queue[tail++] = idx + 1;
        }
        if (y > 0 && paintable[idx - CANVAS_W] && map[idx - CANVAS_W] === 0) {
          map[idx - CANVAS_W] = id;
          queue[tail++] = idx - CANVAS_W;
        }
        if (y < CANVAS_H - 1 && paintable[idx + CANVAS_W] && map[idx + CANVAS_W] === 0) {
          map[idx + CANVAS_W] = id;
          queue[tail++] = idx + CANVAS_W;
        }
      }

      this.regionBounds[id] = [minX, minY, maxX, maxY];
    }
  }

  clientToCanvas(clientX, clientY) {
    const rect = this.paintCanvas.getBoundingClientRect();
    const x = Math.floor(((clientX - rect.left) / rect.width) * CANVAS_W);
    const y = Math.floor(((clientY - rect.top) / rect.height) * CANVAS_H);
    return {
      x: Math.max(0, Math.min(CANVAS_W - 1, x)),
      y: Math.max(0, Math.min(CANVAS_H - 1, y))
    };
  }

  getRegionAt(x, y) {
    if (!this.hasLineArt) return 1;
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

  // Build crisp alpha mask on maskCanvas for a single region (+2px bleed under outline)
  _buildRegionMask(regionId) {
    const bounds = this.regionBounds[regionId];
    if (!bounds) return null;

    const [minX, minY, maxX, maxY] = bounds;
    const pad = 2;
    const bx0 = Math.max(0, minX - pad);
    const by0 = Math.max(0, minY - pad);
    const bx1 = Math.min(CANVAS_W - 1, maxX + pad);
    const by1 = Math.min(CANVAS_H - 1, maxY + pad);
    const bw = bx1 - bx0 + 1;
    const bh = by1 - by0 + 1;

    this.maskCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
    const maskImg = this.maskCtx.createImageData(bw, bh);
    const mData = maskImg.data;
    const map = this.regionMap;

    for (let yPos = minY; yPos <= maxY; yPos++) {
      const rowOffset = yPos * CANVAS_W;
      for (let xPos = minX; xPos <= maxX; xPos++) {
        if (map[rowOffset + xPos] !== regionId) continue;

        const lp = ((yPos - by0) * bw + (xPos - bx0)) * 4;
        mData[lp + 3] = 255;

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
              mData[np + 3] = 255;
            }
          }
        }
      }
    }

    this.maskCtx.putImageData(maskImg, bx0, by0);
    return { bx0, by0, bw, bh };
  }

  // --- Tap-to-Fill (supports Solid, Glitter, and Pattern swatches!) ---
  fillAt(x, y, swatch) {
    if (!this.hasLineArt) {
      // On blank/glow canvas, bucket fills whole canvas background cleanly
      this.paintCtx.fillStyle = getFillStyleForSwatch(this.paintCtx, swatch);
      this.paintCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);
      this._commitChange();
      return true;
    }

    const regionId = this.getRegionAt(x, y);
    if (!regionId) return false;

    const maskBox = this._buildRegionMask(regionId);
    if (!maskBox) return false;
    const { bx0, by0, bw, bh } = maskBox;

    // Paint swatch onto tempCanvas, mask cleanly to region, composite onto paintCanvas
    this.tempCtx.clearRect(bx0, by0, bw, bh);
    this.tempCtx.globalCompositeOperation = 'source-over';
    this.tempCtx.fillStyle = getFillStyleForSwatch(this.tempCtx, swatch);
    this.tempCtx.fillRect(bx0, by0, bw, bh);

    this.tempCtx.globalCompositeOperation = 'destination-in';
    this.tempCtx.drawImage(this.maskCanvas, bx0, by0, bw, bh, bx0, by0, bw, bh);
    this.tempCtx.globalCompositeOperation = 'source-over';

    this.paintCtx.drawImage(this.tempCanvas, bx0, by0, bw, bh, bx0, by0, bw, bh);
    this._commitChange();
    return true;
  }

  // --- Color-by-Number Tap Handler ---
  setColorByNumberActive(num) {
    this.cbnActiveNum = num;
    this.renderColorByNumberOverlay();
  }

  fillColorByNumberAt(x, y, activeNumber, activeHex) {
    const regionId = this.getRegionAt(x, y);
    if (!regionId) return { status: 'miss' };

    const target = this.cbnTargets.get(regionId);
    if (!target) return { status: 'miss' };

    if (target.num !== activeNumber) {
      return { status: 'wrong', expectedNum: target.num };
    }

    const filled = this.fillAt(x, y, { type: 'solid', hex: activeHex });
    if (!filled) return { status: 'miss' };

    target.filled = true;
    this.renderColorByNumberOverlay();

    let remaining = 0;
    this.cbnTargets.forEach((t) => {
      if (!t.filled) remaining++;
    });

    const justCompleted = remaining === 0 && !this.cbnCompleted;
    if (justCompleted) this.cbnCompleted = true;

    return { status: 'filled', completed: justCompleted };
  }

  _detectFilledCbnTargets() {
    const data = this.paintCtx.getImageData(0, 0, CANVAS_W, CANVAS_H).data;
    this.cbnTargets.forEach((t) => {
      const p = (t.y * CANVAS_W + t.x) * 4;
      const isWhite = data[p] > 246 && data[p + 1] > 246 && data[p + 2] > 246;
      t.filled = !isWhite;
    });
  }

  renderColorByNumberOverlay() {
    const ctx = this.overlayCtx;
    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
    if (this.mode !== 'colorByNumber') return;

    this.cbnTargets.forEach((t) => {
      if (t.filled) return;
      const isActive = t.num === this.cbnActiveNum;

      ctx.save();
      if (isActive) {
        ctx.shadowColor = '#ffd43b';
        ctx.shadowBlur = 16;
      }

      // Friendly crisp circular badge
      ctx.beginPath();
      ctx.arc(t.x, t.y, isActive ? 24 : 20, 0, Math.PI * 2);
      ctx.fillStyle = isActive ? '#fff4b8' : 'rgba(255, 255, 255, 0.92)';
      ctx.fill();
      ctx.lineWidth = isActive ? 4.5 : 3;
      ctx.strokeStyle = isActive ? '#ff5ca8' : '#7b6894';
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.fillStyle = isActive ? '#d9267b' : '#35234a';
      ctx.font = `800 ${isActive ? 26 : 22}px "Fredoka", "Nunito", system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(t.num), t.x, t.y + 1);
      ctx.restore();
    });
  }

  // --- Freehand Brushes (Marker, Crayon, Rainbow, Glitter, Glow/Neon, Eraser) ---
  beginStroke(x, y, options) {
    const { stayInLines } = options;
    this.isDrawing = true;
    this.lastPt = { x, y };

    this.activeRegionId = 0;
    this.activeMaskBounds = null;

    const useMask = this.hasLineArt && stayInLines;
    if (useMask) {
      const regionId = this.getRegionAt(x, y);
      if (!regionId) {
        this.isDrawing = false;
        return false;
      }
      this.activeRegionId = regionId;
      this.activeMaskBounds = this._buildRegionMask(regionId);
      this.baseCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
      this.baseCtx.drawImage(this.paintCanvas, 0, 0);
      this.strokeCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
    }

    this._drawSegment(x, y, x + 0.1, y + 0.1, options);
    return true;
  }

  moveStroke(x, y, options) {
    if (!this.isDrawing || !this.lastPt) return;
    this._drawSegment(this.lastPt.x, this.lastPt.y, x, y, options);
    this.lastPt = { x, y };
  }

  endStroke() {
    if (!this.isDrawing) return false;
    this.isDrawing = false;
    this.lastPt = null;
    this.activeRegionId = 0;
    this.activeMaskBounds = null;
    this._commitChange();
    return true;
  }

  _drawSegment(x0, y0, x1, y1, options) {
    const targetCtx = this.activeRegionId > 0 ? this.strokeCtx : this.paintCtx;
    const size = BRUSH_SIZES[options.size] || BRUSH_SIZES.md;
    const tool = options.tool;
    const swatch = options.swatch;
    const symmetry = this.mode === 'glow' ? (options.symmetry || 1) : 1;

    const points = this._getSymmetrySegments(x0, y0, x1, y1, symmetry);

    if (tool === 'eraser') {
      targetCtx.save();
      targetCtx.strokeStyle = this.getBackgroundHex();
      targetCtx.lineWidth = size * 1.25;
      targetCtx.lineCap = 'round';
      targetCtx.lineJoin = 'round';
      for (const [ax, ay, bx, by] of points) {
        targetCtx.beginPath();
        targetCtx.moveTo(ax, ay);
        targetCtx.lineTo(bx, by);
        targetCtx.stroke();
      }
      targetCtx.restore();
    } else if (this.mode === 'glow') {
      const strokeColor = swatch.rainbow
        ? `hsl(${(this.rainbowHue = (this.rainbowHue + 4) % 360)}, 100%, 62%)`
        : swatch.hex;

      targetCtx.save();
      targetCtx.lineCap = 'round';
      targetCtx.lineJoin = 'round';

      // Outer neon glow aura
      targetCtx.strokeStyle = strokeColor;
      targetCtx.shadowColor = strokeColor;
      targetCtx.shadowBlur = size * 1.15;
      targetCtx.lineWidth = size * 0.9;
      for (const [ax, ay, bx, by] of points) {
        targetCtx.beginPath();
        targetCtx.moveTo(ax, ay);
        targetCtx.lineTo(bx, by);
        targetCtx.stroke();
      }

      // Bright white-hot inner neon core
      targetCtx.shadowBlur = 0;
      targetCtx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
      targetCtx.lineWidth = Math.max(3, size * 0.3);
      for (const [ax, ay, bx, by] of points) {
        targetCtx.beginPath();
        targetCtx.moveTo(ax, ay);
        targetCtx.lineTo(bx, by);
        targetCtx.stroke();
      }
      targetCtx.restore();
    } else if (tool === 'rainbow') {
      const dist = Math.hypot(x1 - x0, y1 - y0);
      this.rainbowHue = (this.rainbowHue + Math.max(2, dist * 0.65)) % 360;
      targetCtx.save();
      targetCtx.strokeStyle = `hsl(${this.rainbowHue}, 94%, 58%)`;
      targetCtx.lineWidth = size;
      targetCtx.lineCap = 'round';
      targetCtx.lineJoin = 'round';
      targetCtx.beginPath();
      targetCtx.moveTo(x0, y0);
      targetCtx.lineTo(x1, y1);
      targetCtx.stroke();
      targetCtx.restore();
    } else if (tool === 'crayon') {
      this._drawCrayonSegment(targetCtx, x0, y0, x1, y1, size, swatch);
    } else if (tool === 'glitter') {
      this._drawGlitterSegment(targetCtx, x0, y0, x1, y1, size, swatch);
    } else {
      // Marker (smooth solid, pattern, or glitter tile)
      targetCtx.save();
      targetCtx.strokeStyle = getFillStyleForSwatch(targetCtx, swatch);
      targetCtx.lineWidth = size;
      targetCtx.lineCap = 'round';
      targetCtx.lineJoin = 'round';
      targetCtx.beginPath();
      targetCtx.moveTo(x0, y0);
      targetCtx.lineTo(x1, y1);
      targetCtx.stroke();
      targetCtx.restore();
    }

    // If Stay-Inside-the-Lines is active, composite masked stroke onto paintCanvas
    if (this.activeRegionId > 0 && this.activeMaskBounds) {
      const { bx0, by0, bw, bh } = this.activeMaskBounds;
      this.tempCtx.clearRect(bx0, by0, bw, bh);
      this.tempCtx.globalCompositeOperation = 'source-over';
      this.tempCtx.drawImage(this.strokeCanvas, bx0, by0, bw, bh, bx0, by0, bw, bh);
      this.tempCtx.globalCompositeOperation = 'destination-in';
      this.tempCtx.drawImage(this.maskCanvas, bx0, by0, bw, bh, bx0, by0, bw, bh);
      this.tempCtx.globalCompositeOperation = 'source-over';

      this.paintCtx.drawImage(this.baseCanvas, bx0, by0, bw, bh, bx0, by0, bw, bh);
      this.paintCtx.drawImage(this.tempCanvas, bx0, by0, bw, bh, bx0, by0, bw, bh);
    }
  }

  _drawCrayonSegment(ctx, x0, y0, x1, y1, size, swatch) {
    const dist = Math.hypot(x1 - x0, y1 - y0);
    const steps = Math.max(1, Math.ceil(dist / 3));
    const radius = size * 0.52;
    const [r, g, b] = hexToRgb(swatch.hex || '#ff5ca8');

    ctx.save();
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const cx = x0 + (x1 - x0) * t;
      const cy = y0 + (y1 - y0) * t;

      // Soft translucent wax base + grainy paper-tooth stipples
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.24)`;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 0.78, 0, Math.PI * 2);
      ctx.fill();

      const grains = Math.max(10, Math.floor(size * 0.7));
      for (let k = 0; k < grains; k++) {
        const angle = Math.random() * Math.PI * 2;
        const rad = Math.sqrt(Math.random()) * radius;
        const gx = cx + Math.cos(angle) * rad;
        const gy = cy + Math.sin(angle) * rad;
        const jitter = (Math.random() - 0.5) * 28;
        ctx.fillStyle = `rgba(${Math.min(255, Math.max(0, r + jitter))}, ${Math.min(255, Math.max(0, g + jitter))}, ${Math.min(255, Math.max(0, b + jitter))}, ${0.42 + Math.random() * 0.45})`;
        ctx.fillRect(gx, gy, 2.5 + Math.random() * 2.5, 2.5 + Math.random() * 2.5);
      }
    }
    ctx.restore();
  }

  _drawGlitterSegment(ctx, x0, y0, x1, y1, size, swatch) {
    const dist = Math.hypot(x1 - x0, y1 - y0);
    const steps = Math.max(1, Math.ceil(dist / 6));
    const radius = size * 0.55;
    const baseColors = swatch.colors || [swatch.hex || '#ff5ca8', '#ffffff', '#ffe57f'];

    ctx.save();
    // Shimmering core stroke
    ctx.strokeStyle = getFillStyleForSwatch(ctx, swatch);
    ctx.lineWidth = size * 0.9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();

    // Sparkling flecks & tiny white diamond glints
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const cx = x0 + (x1 - x0) * t;
      const cy = y0 + (y1 - y0) * t;

      for (let k = 0; k < 5; k++) {
        const a = Math.random() * Math.PI * 2;
        const rad = Math.random() * radius;
        const sx = cx + Math.cos(a) * rad;
        const sy = cy + Math.sin(a) * rad;
        ctx.fillStyle = baseColors[Math.floor(Math.random() * baseColors.length)];
        ctx.beginPath();
        ctx.arc(sx, sy, 1.8 + Math.random() * 2.8, 0, Math.PI * 2);
        ctx.fill();
      }

      if (Math.random() < 0.45) {
        const a = Math.random() * Math.PI * 2;
        const rad = Math.random() * radius * 0.9;
        const sx = cx + Math.cos(a) * rad;
        const sy = cy + Math.sin(a) * rad;
        const r = 4 + Math.random() * 4.5;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        for (let p = 0; p < 8; p++) {
          const rr = p % 2 === 0 ? r : r * 0.28;
          const ang = (Math.PI * p) / 4;
          const px = sx + Math.cos(ang) * rr;
          const py = sy + Math.sin(ang) * rr;
          if (p === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
      }
    }
    ctx.restore();
  }

  _getSymmetrySegments(x0, y0, x1, y1, symmetry) {
    if (symmetry === 1) return [[x0, y0, x1, y1]];
    if (symmetry === 2) {
      return [
        [x0, y0, x1, y1],
        [CANVAS_W - x0, y0, CANVAS_W - x1, y1]
      ];
    }

    // 6-fold kaleidoscope mandala around canvas center
    const cx = CANVAS_W / 2;
    const cy = CANVAS_H / 2;
    const out = [];
    for (let i = 0; i < symmetry; i++) {
      const a = (Math.PI * 2 * i) / symmetry;
      const cos = Math.cos(a);
      const sin = Math.sin(a);
      const rx0 = cx + (x0 - cx) * cos - (y0 - cy) * sin;
      const ry0 = cy + (x0 - cx) * sin + (y0 - cy) * cos;
      const rx1 = cx + (x1 - cx) * cos - (y1 - cy) * sin;
      const ry1 = cy + (x1 - cx) * sin + (y1 - cy) * cos;
      out.push([rx0, ry0, rx1, ry1]);
    }
    return out;
  }

  // --- Sticker Stamps ---
  stampSticker(x, y, emoji, sizeKey = 'md') {
    const px = STICKER_SIZES[sizeKey] || STICKER_SIZES.md;
    const tilt = (Math.random() - 0.5) * 0.36;

    this.paintCtx.save();
    this.paintCtx.translate(x, y);
    this.paintCtx.rotate(tilt);
    this.paintCtx.font = `${px}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
    this.paintCtx.textAlign = 'center';
    this.paintCtx.textBaseline = 'middle';
    this.paintCtx.shadowColor = this.mode === 'glow' ? 'rgba(255, 255, 255, 0.55)' : 'rgba(53, 35, 74, 0.25)';
    this.paintCtx.shadowBlur = 10;
    this.paintCtx.fillText(emoji, 0, 0);
    this.paintCtx.restore();

    this._commitChange();
  }

  // --- Clear, Undo, Redo ---
  clear() {
    this.paintCtx.fillStyle = this.getBackgroundHex();
    this.paintCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    if (this.mode === 'colorByNumber') {
      this.cbnCompleted = false;
      this.cbnTargets.forEach((t) => { t.filled = false; });
      this.renderColorByNumberOverlay();
    }
    this._commitChange();
  }

  undo() {
    if (this.undoStack.length <= 1) return false;
    const current = this.undoStack.pop();
    this.redoStack.push(current);
    const previous = this.undoStack[this.undoStack.length - 1];
    this.paintCtx.putImageData(previous, 0, 0);
    if (this.mode === 'colorByNumber') {
      this._detectFilledCbnTargets();
      this.renderColorByNumberOverlay();
    }
    this._notifyHistory();
    this._notifyChange();
    return true;
  }

  redo() {
    if (this.redoStack.length === 0) return false;
    const next = this.redoStack.pop();
    this.undoStack.push(next);
    this.paintCtx.putImageData(next, 0, 0);
    if (this.mode === 'colorByNumber') {
      this._detectFilledCbnTargets();
      this.renderColorByNumberOverlay();
    }
    this._notifyHistory();
    this._notifyChange();
    return true;
  }

  canUndo() {
    return this.undoStack.length > 1;
  }

  canRedo() {
    return this.redoStack.length > 0;
  }

  exportCompositePng() {
    const out = document.createElement('canvas');
    out.width = CANVAS_W;
    out.height = CANVAS_H;
    const g = out.getContext('2d');
    g.drawImage(this.paintCanvas, 0, 0);
    if (this.hasLineArt) {
      g.drawImage(this.lineCanvas, 0, 0);
    }
    return out.toDataURL('image/png');
  }

  exportPaintLayerPng() {
    return this.paintCanvas.toDataURL('image/png');
  }

  _commitChange() {
    const snapshot = this.paintCtx.getImageData(0, 0, CANVAS_W, CANVAS_H);
    this.undoStack.push(snapshot);
    if (this.undoStack.length > MAX_UNDO) {
      this.undoStack.shift();
    }
    this.redoStack = [];
    this._notifyHistory();
    this._notifyChange();
  }

  _notifyHistory() {
    if (typeof this.onHistoryChange === 'function') {
      this.onHistoryChange({
        canUndo: this.canUndo(),
        canRedo: this.canRedo()
      });
    }
  }

  _notifyChange() {
    if (typeof this.onChange === 'function') {
      this.onChange();
    }
  }
}
