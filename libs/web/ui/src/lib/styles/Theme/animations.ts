import { keyframes } from '@mui/material/styles';

export const float = keyframes`
  0%, 100% { transform: translateY(0) rotate(-2deg); }
  50% { transform: translateY(-8px) rotate(2deg); }
`;

export const blink = keyframes`
  0%, 92%, 100% { transform: scaleY(1); }
  95% { transform: scaleY(0.1); }
`;

export const wiggle = keyframes`
  0%, 85%, 100% { transform: rotate(0); }
  88% { transform: rotate(14deg); }
  91% { transform: rotate(-12deg); }
  94% { transform: rotate(8deg); }
  97% { transform: rotate(-4deg); }
`;

export const riseIn = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const popIn = keyframes`
  0% { opacity: 0; transform: scale(.85) translateY(10px); }
  70% { opacity: 1; transform: scale(1.03); }
  100% { opacity: 1; transform: scale(1); }
`;

export const popOut = keyframes`
  to { opacity: 0; transform: scale(.8) rotate(-4deg); }
`;

export const bounce = keyframes`
  0%, 100% { transform: scale(1); }
  40% { transform: scale(1.35) rotate(-15deg); }
  70% { transform: scale(.9); }
`;

/** Honour the user's OS setting to reduce motion. */
export const reducedMotion = {
  '@media (prefers-reduced-motion: reduce)': {
    animation: 'none',
    transition: 'none',
  },
};

/** Loading placeholder sweep. */
export const shimmer = keyframes`
  from { background-position: -200% 0; }
  to { background-position: 200% 0; }
`;

/** Slow wandering float for decorative doodles. */
export const drift = keyframes`
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  33% { transform: translate(6px, -10px) rotate(12deg); }
  66% { transform: translate(-6px, -4px) rotate(-10deg); }
`;

/** Sticky tape slapped onto a note when it gets pinned. */
export const tapeDrop = keyframes`
  0% { opacity: 0; transform: translateX(-50%) translateY(-18px) rotate(-14deg) scale(1.3); }
  60% { opacity: 1; transform: translateX(-50%) translateY(2px) rotate(-1deg) scale(.95); }
  100% { opacity: 1; transform: translateX(-50%) rotate(-3deg) scale(1); }
`;

/** Soft halo around something that just appeared. */
export const glowPulse = (color: string) => keyframes`
  0% { box-shadow: 0 0 0 0 ${color}; }
  70% { box-shadow: 0 0 0 14px transparent; }
  100% { box-shadow: 0 0 0 0 transparent; }
`;

/** Gentle "look at me" beat for a call-to-action. */
export const heartbeat = keyframes`
  0%, 100% { transform: scale(1); }
  14% { transform: scale(1.06); }
  28% { transform: scale(1); }
  42% { transform: scale(1.06); }
`;

/** Sparkle burst: grow, spin, fade. */
export const sparkle = keyframes`
  0% { opacity: 0; transform: scale(0) rotate(0deg); }
  40% { opacity: 1; transform: scale(1.1) rotate(90deg); }
  100% { opacity: 0; transform: scale(.4) rotate(180deg); }
`;

/** Side-to-side sway, pivoting at the bottom (flowers, plants). */
export const sway = keyframes`
  0%, 100% { transform: rotate(-8deg); }
  50% { transform: rotate(8deg); }
`;

/** Twinkle: pulse in size and brightness with a little spin. */
export const twinkle = keyframes`
  0%, 100% { transform: scale(1) rotate(0deg); opacity: 1; }
  50% { transform: scale(.75) rotate(20deg); opacity: .7; }
`;

/** Quick happy hop, used on hover. */
export const hop = keyframes`
  0%, 100% { transform: translateY(0) scale(1); }
  35% { transform: translateY(-8px) scale(1.12, .92); }
  60% { transform: translateY(0) scale(.94, 1.06); }
`;

/** Slow full turn (sun rays). */
export const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

/** Sleepy rocking (moon). */
export const rock = keyframes`
  0%, 100% { transform: rotate(-10deg) translateY(0); }
  50% { transform: rotate(6deg) translateY(-3px); }
`;

/** Playful side-to-side shake (icons on hover). */
export const shake = keyframes`
  0%, 100% { transform: rotate(0deg) translateX(0); }
  15% { transform: rotate(-14deg) translateX(-2px); }
  30% { transform: rotate(12deg) translateX(2px); }
  45% { transform: rotate(-9deg) translateX(-1px); }
  60% { transform: rotate(6deg) translateX(1px); }
  75% { transform: rotate(-3deg); }
`;

/** Hover wiggle: a touch bouncier than `shake` (separate name so it can replay). */
export const wobble = keyframes`
  0%, 100% { transform: rotate(0deg) scale(1); }
  20% { transform: rotate(-16deg) scale(1.08); }
  40% { transform: rotate(12deg) scale(1.08); }
  60% { transform: rotate(-8deg) scale(1.04); }
  80% { transform: rotate(4deg) scale(1.02); }
`;
