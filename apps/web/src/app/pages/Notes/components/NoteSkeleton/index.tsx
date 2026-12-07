import { SkeletonCard } from './styles';

const SHAPES = [
  { h: 150, t: -1 },
  { h: 210, t: 1.2 },
  { h: 130, t: 0.6 },
  { h: 180, t: -0.8 },
  { h: 120, t: 1 },
  { h: 200, t: -1.2 },
];

/** Shimmering sticky-note placeholders while notes load. */
export function NoteSkeletons() {
  return (
    <>
      {SHAPES.map((s, i) => (
        <SkeletonCard key={i} heightPx={s.h} tilt={s.t} aria-hidden />
      ))}
    </>
  );
}

export default NoteSkeletons;
