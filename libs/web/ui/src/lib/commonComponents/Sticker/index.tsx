import type { ReactElement } from 'react';
import { useTheme } from '@mui/material/styles';
import type { PastelColor } from '../../styles/Theme/colors';
import {
  BlinkingEyes,
  StickerSvg,
  SunRays,
  TwinkleStar,
  type StickerKind,
} from './styles';

export type { StickerKind } from './styles';
export const STICKER_KINDS: StickerKind[] = [
  'buddy',
  'heart',
  'star',
  'cloud',
  'flower',
  'sun',
  'moon',
];

export interface StickerProps {
  kind: StickerKind;
  /** Pastel token for the main fill (sun and moon use fixed colours). */
  color: PastelColor;
  size?: number;
  /** Offset the idle animation so neighbouring stickers don't move in sync. */
  delayS?: number;
}

const SUN_RAY_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];
const PETAL_ANGLES = [0, 72, 144, 216, 288];
const BINDING_RINGS = [11, 18, 25];

/** Tiny animated doodle in the Ledgie style, for decorating cards. */
export function Sticker({
  kind,
  color,
  size = 34,
  delayS = 0,
}: Readonly<StickerProps>) {
  const { pastel } = useTheme().palette;
  const fill = pastel[color];
  const { ink, rose: cheek, white } = pastel;

  const eyes = (cx: number, cy: number, gap: number) => (
    <BlinkingEyes>
      <circle cx={cx - gap / 2} cy={cy} r="1.8" fill={ink} />
      <circle cx={cx + gap / 2} cy={cy} r="1.8" fill={ink} />
    </BlinkingEyes>
  );
  const smile = (cx: number, cy: number) => (
    <path
      d={`M${cx - 2.5} ${cy} q2.5 2.5 5 0`}
      stroke={ink}
      strokeWidth="1.6"
      fill="none"
      strokeLinecap="round"
    />
  );
  const face = (cx: number, cy: number, gap = 7) => (
    <>
      {eyes(cx, cy, gap)}
      {smile(cx, cy + 4)}
    </>
  );
  const cheeks = (y: number, x1: number, x2: number) => (
    <>
      <circle cx={x1} cy={y} r="1.8" fill={cheek} opacity={0.8} />
      <circle cx={x2} cy={y} r="1.8" fill={cheek} opacity={0.8} />
    </>
  );

  const shapes: Record<StickerKind, ReactElement> = {
    buddy: (
      <>
        <rect x="9" y="5" width="22" height="28" rx="6" fill={fill} />
        <rect
          x="12"
          y="5"
          width="19"
          height="28"
          rx="5"
          fill={white}
          opacity={0.35}
        />
        {BINDING_RINGS.map((y) => (
          <rect
            key={y}
            x="7"
            y={y}
            width="5"
            height="2.5"
            rx="1.2"
            fill={ink}
            opacity={0.45}
          />
        ))}
        {cheeks(22, 16, 28)}
        {face(22, 18)}
      </>
    ),
    heart: (
      <>
        <path
          d="M20 34s-13-8-13-17a7 7 0 0 1 13-3.5A7 7 0 0 1 33 17c0 9-13 17-13 17z"
          fill={fill}
        />
        {face(20, 19)}
      </>
    ),
    star: (
      <>
        <path
          d="M20 4l4.6 9.6 10.4 1.4-7.6 7.3 1.9 10.4L20 27.8l-9.3 4.9 1.9-10.4L5 15l10.4-1.4z"
          fill={fill}
        />
        {face(20, 18, 6)}
      </>
    ),
    cloud: (
      <>
        <path
          d="M11 30a7 7 0 0 1-.8-14 9 9 0 0 1 17.4-1.6A7.5 7.5 0 0 1 29.5 30z"
          fill={fill}
        />
        {face(20, 21)}
      </>
    ),
    flower: (
      <>
        <path
          d="M20 26v10"
          stroke={pastel.mint}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <ellipse
          cx="25"
          cy="33"
          rx="4"
          ry="2"
          fill={pastel.mint}
          transform="rotate(-30 25 33)"
        />
        {PETAL_ANGLES.map((deg) => (
          <ellipse
            key={deg}
            cx="20"
            cy="9"
            rx="5"
            ry="6.5"
            fill={fill}
            transform={`rotate(${deg} 20 17)`}
          />
        ))}
        <circle cx="20" cy="17" r="6" fill={pastel.peachSoft} />
        {face(20, 16, 5)}
      </>
    ),
    sun: (
      <>
        {/* Chunky rounded rays that touch the face, so it reads as one shape */}
        <SunRays>
          {SUN_RAY_ANGLES.map((deg) => (
            <path
              key={deg}
              d="M20 1.5c1.4 0 4.2 6.5 3.6 8.2-.6 1.2-6.6 1.2-7.2 0-.6-1.7 2.2-8.2 3.6-8.2z"
              fill={pastel.butterDeep}
              transform={`rotate(${deg} 20 20)`}
            />
          ))}
        </SunRays>
        <circle cx="20" cy="20" r="11" fill={pastel.butter} />
        <circle cx="16" cy="16" r="3" fill={white} opacity={0.45} />
        {cheeks(23.5, 14, 26)}
        {face(20, 19.5, 6.5)}
      </>
    ),
    moon: (
      <>
        <path
          d="M24 5a14 14 0 1 0 11 22A11 11 0 0 1 24 5z"
          fill={pastel.lavenderLight}
        />
        <TwinkleStar
          d="M33 5l1.2 2.8L37 9l-2.8 1.2L33 13l-1.2-2.8L29 9l2.8-1.2z"
          fill={pastel.butter}
        />
        <circle cx="13" cy="26" r="1.8" fill={cheek} opacity={0.7} />
        {/* Sleepy closed eyes */}
        <path
          d="M10 20q2 1.6 4 0M17 20q2 1.6 4 0"
          stroke={ink}
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        {smile(15.3, 25)}
      </>
    ),
  };

  return (
    <StickerSvg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      kind={kind}
      delayS={delayS}
      aria-hidden
    >
      {shapes[kind]}
    </StickerSvg>
  );
}

export default Sticker;
