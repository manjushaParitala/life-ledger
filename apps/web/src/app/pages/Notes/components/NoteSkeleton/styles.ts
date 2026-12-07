import { styled } from '@mui/material/styles';
import { reducedMotion, shimmer } from '@life-ledger/ui';

export const SkeletonCard = styled('div', {
  shouldForwardProp: (p) => p !== 'heightPx' && p !== 'tilt',
})<{ heightPx: number; tilt: number }>(({ theme, heightPx, tilt }) => {
  const { lavenderSoft, white } = theme.palette.pastel;
  return {
    breakInside: 'avoid',
    height: heightPx,
    marginBottom: theme.spacing(2),
    borderRadius: theme.shape.borderRadius,
    transform: `rotate(${tilt}deg)`,
    background: `linear-gradient(90deg, ${lavenderSoft} 25%, ${white} 50%, ${lavenderSoft} 75%)`,
    backgroundSize: '200% 100%',
    animation: `${shimmer} 1.4s ease-in-out infinite`,
    ...reducedMotion,
  };
});
