import { styled } from '@mui/material/styles';
import { drift, reducedMotion } from '../../styles/Theme/animations';

export const Layer = styled('div')({
  position: 'absolute',
  inset: 0,
  pointerEvents: 'none',
  overflow: 'visible',
});

export const Doodle = styled('svg', {
  shouldForwardProp: (p) => p !== 'top' && p !== 'left' && p !== 'delay',
})<{ top: string; left: string; delay: number }>(({ top, left, delay }) => ({
  position: 'absolute',
  top,
  left,
  animation: `${drift} 6s ease-in-out ${delay}s infinite`,
  ...reducedMotion,
}));
