import { styled } from '@mui/material/styles';
import { blink, float } from '../../styles/Theme/animations';

export const MascotSvg = styled('svg')({
  overflow: 'visible',
  animation: `${float} 4s ease-in-out infinite`,
});

export const Eyes = styled('g')({
  transformOrigin: '64px 50px',
  animation: `${blink} 5s infinite`,
});
