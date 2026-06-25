import React, { useEffect, useRef, useState } from 'react';

const cursorStates = {
  default: { size: 48, opacity: 1, glow: false },
  link: { size: 44, opacity: 0.72, glow: false },
  button: { size: 80, opacity: 1, glow: true },
  card: { size: 70, opacity: 1, glow: true },
  industry: { size: 70, opacity: 1, glow: true },
  workflow: { size: 70, opacity: 1, glow: true }
};

const lerp = (start, end, amount) => start + (end - start) * amount;

export default function MagneticCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const target = useRef({ x: -120, y: -120 });
  const dot = useRef({ x: -120, y: -120 });
  const ring = useRef({ x: -120, y: -120 });
  const activeMagnet = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [cursor, setCursor] = useState(cursorStates.default);

  useEffect(() => {
    const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updateEnabled = () => setEnabled(supportsHover.matches);

    updateEnabled();
    supportsHover.addEventListener('change', updateEnabled);

    return () => supportsHover.removeEventListener('change', updateEnabled);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    let frame = null;

    const resetMagnet = () => {
      if (activeMagnet.current) {
        activeMagnet.current.style.transform = '';
        activeMagnet.current = null;
      }
    };

    const moveMagnet = (element, event) => {
      if (!element) {
        resetMagnet();
        return;
      }

      const rect = element.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const distance = Math.hypot(dx, dy);

      if (distance > 96) {
        resetMagnet();
        return;
      }

      if (activeMagnet.current && activeMagnet.current !== element) {
        activeMagnet.current.style.transform = '';
      }

      activeMagnet.current = element;
      element.style.transform = `translate3d(${(dx / 96) * 12}px, ${(dy / 96) * 12}px, 0)`;
    };

    const updateCursorState = (event) => {
      const cursorTarget = event.target.closest('[data-cursor]');
      const implicitTarget = event.target.closest('a, button, [role="button"]');
      const cardTarget = event.target.closest('.framework-card, .case-dashboard, .comparison-row, .industry-preview-panel, .metric-card, .ai-solution-card');
      const type = cursorTarget?.dataset.cursor || (cardTarget ? 'card' : implicitTarget ? 'link' : 'default');
      setCursor(cursorStates[type] || cursorStates.default);

      if (cardTarget) {
        cardTarget.classList.add('cursor-card-hover');
      }

      document.querySelectorAll('.cursor-card-hover').forEach((item) => {
        if (item !== cardTarget) item.classList.remove('cursor-card-hover');
      });
    };

    const onMouseMove = (event) => {
      target.current.x = event.clientX;
      target.current.y = event.clientY;
      updateCursorState(event);
      moveMagnet(event.target.closest('[data-magnetic], button, [role="button"]'), event);
    };

    const onMouseLeave = () => {
      target.current.x = -120;
      target.current.y = -120;
      setCursor(cursorStates.default);
      resetMagnet();
      document.querySelectorAll('.cursor-card-hover').forEach((item) => item.classList.remove('cursor-card-hover'));
    };

    const render = () => {
      dot.current.x = lerp(dot.current.x, target.current.x, 0.45);
      dot.current.y = lerp(dot.current.y, target.current.y, 0.45);
      ring.current.x = lerp(ring.current.x, target.current.x, 0.18);
      ring.current.y = lerp(ring.current.y, target.current.y, 0.18);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dot.current.x}px, ${dot.current.y}px, 0) translate(-50%, -50%)`;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0) translate(-50%, -50%)`;
      }

      frame = window.requestAnimationFrame(render);
    };

    frame = window.requestAnimationFrame(render);
    document.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      resetMagnet();
      document.querySelectorAll('.cursor-card-hover').forEach((item) => item.classList.remove('cursor-card-hover'));
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        className={`magnetic-cursor-ring ${cursor.glow ? 'is-glowing' : ''}`}
        aria-hidden="true"
        style={{
          width: cursor.size,
          height: cursor.size,
          opacity: cursor.opacity
        }}
      />
      <div ref={dotRef} className="magnetic-cursor-dot" aria-hidden="true" />
    </>
  );
}
