// Which text is on screen during a row (pure, so the layout rules are unit-testable).
import type { Card } from './layout';
import type { RowProps } from './types';

/** The card slot during row i: the cutaway, else the fix card (its row and the repeat after it), else a banner. */
export function cardFor(rows: RowProps[], i: number): Card | null {
  const row = rows[i];
  if (!row || row.endCard) return null;
  if (row.cutaway) return { kind: 'cutaway' };
  const fixIdx = rows.findIndex((r) => r.fix);
  if (fixIdx >= 0 && i >= fixIdx && i <= fixIdx + 1) return { kind: 'fix', fix: rows[fixIdx].fix! };
  if (row.banner) return { kind: 'banner', text: row.banner };
  return null;
}

/** A spoken row shows a caption; the end card and silent action rows don't. */
export const hasCaption = (row: RowProps) => !row.endCard && !!row.who && !!row.line;
