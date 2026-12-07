import { useTheme } from '@mui/material/styles';
import { Eyes, MascotSvg } from './styles';

export interface MascotProps {
  size?: number;
}

const BINDING_RINGS = [30, 48, 66, 84];

/** "Ledgie": a small smiling notebook that keeps track of things for you. */
export function Mascot({ size = 120 }: Readonly<MascotProps>) {
  const { pastel } = useTheme().palette;
  return (
    <MascotSvg viewBox="0 0 120 120" width={size} height={size} aria-hidden>
      <ellipse cx="60" cy="112" rx="30" ry="5" fill={pastel.lavenderSoft} />
      <rect
        x="26"
        y="14"
        width="68"
        height="86"
        rx="14"
        fill={pastel.lavender}
      />
      <rect
        x="34"
        y="14"
        width="60"
        height="86"
        rx="12"
        fill={pastel.lavenderLight}
      />
      {BINDING_RINGS.map((y) => (
        <rect
          key={y}
          x="22"
          y={y}
          width="12"
          height="5"
          rx="2.5"
          fill={pastel.ink}
          opacity={0.5}
        />
      ))}
      <Eyes>
        <circle cx="54" cy="50" r="4.5" fill={pastel.ink} />
        <circle cx="76" cy="50" r="4.5" fill={pastel.ink} />
      </Eyes>
      <circle cx="47" cy="62" r="5" fill={pastel.rose} opacity={0.8} />
      <circle cx="83" cy="62" r="5" fill={pastel.rose} opacity={0.8} />
      <path
        d="M57 63 Q65 71 73 63"
        stroke={pastel.ink}
        strokeWidth="3.5"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M86 20 l4 -8 l4 8 l-4 3z" fill={pastel.peach} />
      <circle cx="102" cy="34" r="3" fill={pastel.mint} />
    </MascotSvg>
  );
}

export default Mascot;
