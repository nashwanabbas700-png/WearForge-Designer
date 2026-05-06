import { proxy } from 'valtio';

const state = proxy({
  intro: true,
  color: '#EFBD48',
  isLogoTexture: true,
  isFullTexture: false,
  logoDecal: './jerry_logo.svg',
  fullDecal: './jerry_logo.svg',
});

export default state;
