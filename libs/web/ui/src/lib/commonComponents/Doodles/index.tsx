import { useTheme } from '@mui/material/styles';
import { Doodle, Layer } from './styles';

const STAR =
  'M12 2l2.6 6.3L21 9l-5 4.4L17.5 20 12 16.6 6.5 20 8 13.4 3 9l6.4-.7z';
const HEART =
  'M12 21s-7-4.5-9.3-9A5.2 5.2 0 0 1 12 6a5.2 5.2 0 0 1 9.3 6c-2.3 4.5-9.3 9-9.3 9z';
const SPARK = 'M12 2v6M12 16v6M2 12h6M16 12h6';

/**
 * Tiny pastel stars, hearts and sparkles drifting behind a header.
 * Place inside a `position: relative` container.
 */
export function Doodles() {
  const { pastel } = useTheme().palette;
  const items = [
    { d: STAR, fill: pastel.peach, size: 18, top: '8%', left: '42%', delay: 0 },
    {
      d: HEART,
      fill: pastel.rose,
      size: 16,
      top: '58%',
      left: '55%',
      delay: 1.2,
    },
    {
      d: SPARK,
      stroke: pastel.lavender,
      size: 16,
      top: '12%',
      left: '68%',
      delay: 0.6,
    },
    { d: STAR, fill: pastel.mint, size: 12, top: '62%', left: '35%', delay: 2 },
    {
      d: HEART,
      fill: pastel.sky,
      size: 12,
      top: '20%',
      left: '82%',
      delay: 1.6,
    },
  ];
  return (
    <Layer aria-hidden>
      {items.map((it, i) => (
        <Doodle
          key={i}
          viewBox="0 0 24 24"
          width={it.size}
          height={it.size}
          top={it.top}
          left={it.left}
          delay={it.delay}
        >
          <path
            d={it.d}
            fill={it.fill ?? 'none'}
            stroke={it.stroke}
            strokeWidth={it.stroke ? 3 : 0}
            strokeLinecap="round"
          />
        </Doodle>
      ))}
    </Layer>
  );
}

export default Doodles;
