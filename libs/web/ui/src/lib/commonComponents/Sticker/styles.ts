import { styled } from '@mui/material/styles';
import {
  blink,
  drift,
  float,
  heartbeat,
  reducedMotion,
  rock,
  spin,
  sway,
  twinkle,
} from '../../styles/Theme/animations';

export type StickerKind =
  'buddy' | 'heart' | 'star' | 'cloud' | 'flower' | 'sun' | 'moon';

/** Each sticker's idle animation. Slightly different speeds keep a board lively. */
const IDLE: Record<StickerKind, { anim: string; origin: string }> = {
  buddy: { anim: `${float} 3.6s ease-in-out infinite`, origin: '50% 50%' },
  heart: { anim: `${heartbeat} 2.2s ease-in-out infinite`, origin: '50% 60%' },
  star: { anim: `${twinkle} 2.6s ease-in-out infinite`, origin: '50% 50%' },
  cloud: { anim: `${drift} 5s ease-in-out infinite`, origin: '50% 50%' },
  flower: { anim: `${sway} 3s ease-in-out infinite`, origin: '50% 100%' },
  sun: { anim: `${float} 4s ease-in-out infinite`, origin: '50% 50%' },
  moon: { anim: `${rock} 4.5s ease-in-out infinite`, origin: '50% 80%' },
};

export const StickerSvg = styled('svg', {
  shouldForwardProp: (p) => p !== 'kind' && p !== 'delayS',
})<{ kind: StickerKind; delayS: number }>(({ kind, delayS }) => ({
  display: 'block',
  overflow: 'visible',
  transformOrigin: IDLE[kind].origin,
  animation: IDLE[kind].anim,
  animationDelay: `${delayS}s`,
  ...reducedMotion,
}));

export const BlinkingEyes = styled('g')({
  transformOrigin: '50% 46%',
  animation: `${blink} 4.5s infinite`,
  ...reducedMotion,
});

/** Sun rays turn slowly around the face. */
export const SunRays = styled('g')({
  transformOrigin: '20px 20px',
  animation: `${spin} 12s linear infinite`,
  ...reducedMotion,
});

/** Tiny star beside the moon. */
export const TwinkleStar = styled('path')({
  transformOrigin: '33px 9px',
  animation: `${twinkle} 1.8s ease-in-out infinite`,
  ...reducedMotion,
});
