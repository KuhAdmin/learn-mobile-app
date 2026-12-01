import { loadFont } from '@remotion/google-fonts/Nunito';

export const { fontFamily } = loadFont('normal', { weights: ['700', '800', '900'], subsets: ['latin'] });

export const C = {
  lavender: '#F0F2FD',
  lavender2: '#E3E6FA',
  purple: '#6B3FD6',
  purpleDark: '#4A2A9E',
  mint: '#7FD8BE',
  mintDark: '#3FA88A',
  mintPale: '#DDF5EC',
  ink: '#2A2A35',
  red: '#E5484D',
  green: '#1F9D63',
  white: '#FFFFFF',
};

export { DESK_TOP, H, W } from './layout';
