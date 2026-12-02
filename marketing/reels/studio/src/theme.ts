import { loadFont } from '@remotion/google-fonts/Nunito';

export const { fontFamily } = loadFont('normal', { weights: ['700', '800', '900'], subsets: ['latin'] });

// The app's own palette (src/theme/tokens.ts and the app's quiz/path colours), not the logo's lavender and purple.
// pipeline/palette.test.ts keeps it that way.
export const C = {
  bg: '#EBF5F7', // app background, pale aqua
  bg2: '#DCEEF1', // a step deeper, for the floor and the wall's lower half
  teal: '#2A9D8F', // pathTeal
  tealDeep: '#1F7A6F', // learning-path completed node base
  mint: '#9FD3C7', // accentTeal
  mintCard: '#DDF0EA',
  salmon: '#F2A08B', // accentSalmon
  peach: '#FAD6C9', // peachFill
  wrong: '#D9694F', // the app's wrong-answer colour
  right: '#2A9D8F',
  divider: '#CFE0E4',
  ink: '#2A2A35',
  white: '#FFFFFF',
};

export { DESK_TOP, H, W } from './layout';
