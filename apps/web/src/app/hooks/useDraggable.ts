import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from 'react';

interface Point {
  x: number;
  y: number;
}

/** Moves smaller than this are a tap, not a drag. */
const DRAG_THRESHOLD = 5;

const clamp = (
  p: Point,
  size: number,
  margin: number,
  topInset = 0,
): Point => ({
  x: Math.min(Math.max(p.x, margin), window.innerWidth - size - margin),
  y: Math.min(
    Math.max(p.y, topInset + margin),
    window.innerHeight - size - margin,
  ),
});

/**
 * Drag a fixed-position element anywhere on screen with mouse or touch.
 * On release it snaps to the nearer side, like a chat bubble, and the spot
 * goes to `onSave` (the caller stores it; `saved` hands it back later). A drag never counts as a click. `topInset` keeps it below
 * a fixed header (e.g. the app bar) so it can't slide underneath.
 */
export function useDraggable(
  size: number,
  {
    saved = null,
    onSave,
    margin = 24,
    topInset = 0,
  }: {
    /** Where it was left last time; null = the stylesheet's default corner. */
    saved?: Point | null;
    onSave?: (p: Point) => void;
    margin?: number;
    topInset?: number;
  } = {},
) {
  const [pos, setPos] = useState<Point | null>(null);
  const posRef = useRef<Point | null>(null);
  posRef.current = pos;
  const [dragging, setDragging] = useState(false);
  const start = useRef<{ pointer: Point; origin: Point } | null>(null);
  const moved = useRef(false);

  // Saved spot arrives (or changes elsewhere): move there, unless mid-drag.
  const savedX = saved?.x;
  const savedY = saved?.y;
  useEffect(() => {
    if (start.current) return;
    setPos(
      savedX === undefined || savedY === undefined
        ? null
        : clamp({ x: savedX, y: savedY }, size, margin, topInset),
    );
  }, [savedX, savedY, size, margin, topInset]);

  // Keep it on screen when the window shrinks.
  useEffect(() => {
    const onResize = () =>
      setPos((p) => (p ? clamp(p, size, margin, topInset) : p));
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [size, margin, topInset]);

  const onPointerDown = useCallback((e: PointerEvent<HTMLElement>) => {
    if (e.button !== 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    start.current = {
      pointer: { x: e.clientX, y: e.clientY },
      origin: { x: rect.left, y: rect.top },
    };
    moved.current = false;
    e.currentTarget.setPointerCapture(e.pointerId);
  }, []);

  const onPointerMove = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      const s = start.current;
      if (!s) return;
      const dx = e.clientX - s.pointer.x;
      const dy = e.clientY - s.pointer.y;
      if (!moved.current && Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
      moved.current = true;
      setDragging(true);
      setPos(
        clamp(
          { x: s.origin.x + dx, y: s.origin.y + dy },
          size,
          margin,
          topInset,
        ),
      );
    },
    [size, margin, topInset],
  );

  const onPointerUp = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      if (!start.current) return;
      start.current = null;
      e.currentTarget.releasePointerCapture(e.pointerId);
      if (!moved.current) return;
      setDragging(false);
      const p = posRef.current;
      if (!p) return;
      const left = p.x + size / 2 < window.innerWidth / 2;
      const snapped = clamp(
        { x: left ? margin : window.innerWidth, y: p.y },
        size,
        margin,
        topInset,
      );
      const rounded = { x: Math.round(snapped.x), y: Math.round(snapped.y) };
      setPos(rounded);
      onSave?.(rounded);
    },
    [size, margin, topInset, onSave],
  );

  /** Wrap the element's onClick: ignores the click a drag ends with. */
  const guardClick = useCallback(
    (handler: () => void) => () => {
      if (moved.current) {
        moved.current = false;
        return;
      }
      handler();
    },
    [],
  );

  return {
    dragging,
    guardClick,
    handlers: { onPointerDown, onPointerMove, onPointerUp },
    /** Inline position; null keeps the default corner from the stylesheet. */
    style: pos
      ? { left: pos.x, top: pos.y, right: 'auto', bottom: 'auto' }
      : undefined,
  };
}
