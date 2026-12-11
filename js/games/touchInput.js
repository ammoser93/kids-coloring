// Reliable multi-touch directional input helpers for mobile & desktop
// Prevents mobile long-press context menus, text selection, and accidental pointerleave drops

export function bindHoldButton(btn, { onPress, onRelease }) {
  let activePointerId = null;

  function release() {
    if (activePointerId === null) return;
    activePointerId = null;
    btn.classList.remove('held');
    if (typeof onRelease === 'function') onRelease();
  }

  function onPointerDown(e) {
    e.preventDefault();
    if (activePointerId !== null) return;
    activePointerId = e.pointerId;
    btn.classList.add('held');
    try {
      btn.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture isn't supported
    }
    if (typeof onPress === 'function') onPress();
  }

  function onPointerUp(e) {
    if (e.pointerId !== activePointerId) return;
    e.preventDefault();
    try {
      if (btn.hasPointerCapture(e.pointerId)) btn.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
    release();
  }

  function onLostCapture() {
    release();
  }

  function preventDefault(e) {
    e.preventDefault();
  }

  btn.addEventListener('pointerdown', onPointerDown);
  btn.addEventListener('pointerup', onPointerUp);
  btn.addEventListener('pointercancel', onPointerUp);
  btn.addEventListener('lostpointercapture', onLostCapture);
  btn.addEventListener('contextmenu', preventDefault);
  btn.addEventListener('selectstart', preventDefault);
  window.addEventListener('blur', release);

  return () => {
    release();
    btn.removeEventListener('pointerdown', onPointerDown);
    btn.removeEventListener('pointerup', onPointerUp);
    btn.removeEventListener('pointercancel', onPointerUp);
    btn.removeEventListener('lostpointercapture', onLostCapture);
    btn.removeEventListener('contextmenu', preventDefault);
    btn.removeEventListener('selectstart', preventDefault);
    window.removeEventListener('blur', release);
  };
}

export function bindRepeatButton(btn, onAction, { initialDelay = 240, repeatMs = 110 } = {}) {
  let delayTimer = null;
  let repeatTimer = null;

  function stopRepeat() {
    clearTimeout(delayTimer);
    clearInterval(repeatTimer);
    delayTimer = null;
    repeatTimer = null;
  }

  const unbindHold = bindHoldButton(btn, {
    onPress() {
      stopRepeat();
      onAction();
      delayTimer = setTimeout(() => {
        repeatTimer = setInterval(onAction, repeatMs);
      }, initialDelay);
    },
    onRelease() {
      stopRepeat();
    }
  });

  return () => {
    stopRepeat();
    unbindHold();
  };
}
