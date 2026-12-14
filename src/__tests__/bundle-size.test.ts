import { describe, expect, it } from '@jest/globals';

/**
 * Keeps the app download small. Importing from a package root bundles everything in it: all 18 weights of a
 * Google font, or all 19 icon sets of @expo/vector-icons (≈ 10 MB together). Import one file instead:
 *   import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
 *   import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
 */
const fs: {
  readdirSync(dir: string, opts: { withFileTypes: true }): { name: string; isDirectory(): boolean }[];
  readFileSync(file: string, enc: 'utf8'): string;
} = require('fs');

const SRC = `${process.cwd()}/src`;

function sourceFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = `${dir}/${d.name}`;
    if (d.isDirectory()) return d.name === '__tests__' ? [] : sourceFiles(p);
    return /\.(ts|tsx)$/.test(d.name) ? [p] : [];
  });
}

describe('bundle size', () => {
  it('never imports a whole icon or font package', () => {
    const offenders = sourceFiles(SRC).filter((f) => /from '@expo\/vector-icons'|from '@expo-google-fonts\/[a-z-]+'/.test(fs.readFileSync(f, 'utf8')));
    expect(offenders).toEqual([]);
  });
});
