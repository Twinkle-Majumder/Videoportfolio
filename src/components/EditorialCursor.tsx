import { useEffect, useRef, useState } from 'react';

type CursorVariant = 'default' | 'play' | 'view';

export function EditorialCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');

  const cursorRef = useRef<HTMLDivElement | null>(null);
  const targetPos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateEnabled = () => {
      const active = finePointer.matches && !reducedMotion.matches;
      setEnabled(active);
      if (active) {
        document.body.classList.add('has-editorial-cursor');
      } else {
        document.body.classList.remove('has-editorial-cursor');
      }
    };

    updateEnabled();
    finePointer.addEventListener('change', updateEnabled);
    reducedMotion.addEventListener('change', updateEnabled);

    return () => {
      finePointer.removeEventListener('change', updateEnabled);
      reducedMotion.removeEventListener('change', updateEnabled);
      document.body.classList.remove('has-editorial-cursor');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;
      setVisible(true);

      const rawTarget = e.target;
      const element =
        rawTarget instanceof Element
          ? rawTarget
          : rawTarget instanceof Node
            ? rawTarget.parentElement
            : null;

      if (!element || typeof element.closest !== 'function') {
        setVariant('default');
        return;
      }

      const playEl = element.closest('[data-cursor="play"]');
      if (playEl) {
        setVariant('play');
        return;
      }

      const viewEl = element.closest('[data-cursor="view"], a');
      if (viewEl) {
        setVariant('view');
        return;
      }

      setVariant('default');
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    const tick = () => {
      const lerp = 0.2;
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * lerp;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * lerp;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0) translate(-50%, -50%)`;
      }
      rafRef.current = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [enabled]);

  if (!enabled) return null;

  const isExpanded = variant === 'play' || variant === 'view';

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[70] will-change-transform"
      style={{
        opacity: visible ? 1 : 0,
        transition: 'opacity 180ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <div
        className={`flex items-center justify-center rounded-full transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isExpanded
            ? 'h-9 min-w-[66px] px-3.5 border border-[#D95D24]/70 bg-[#121212]/70 backdrop-blur-md text-[#F4F1EA]'
            : 'h-[10px] w-[10px] bg-[#D95D24]'
        }`}
      >
        {isExpanded && (
          <span className="font-mono text-[10px] font-medium tracking-[0.2em] uppercase whitespace-nowrap">
            {variant === 'play' ? 'PLAY' : 'VIEW'}
          </span>
        )}
      </div>
    </div>
  );
}
