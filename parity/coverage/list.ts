export interface ListRow {
  id: string;
  absent: boolean;
}

const ABSENT = 'absent';
const STATUS_COLUMN = 'status';
const SEPARATOR_CELL = /^:?-+:?$/;
const ID_CELL = /^`([^`]+)`$/;

function cellsOf(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

function isSeparator(cells: string[]): boolean {
  return cells.every((cell) => SEPARATOR_CELL.test(cell));
}

/**
 * The rows of every markdown table whose first cell is a backticked id. A row is absent when
 * its table has a Status column and the row's cell there is exactly `absent`. Prose is ignored.
 */
export function readList(markdown: string): ListRow[] {
  const rows: ListRow[] = [];
  let statusIndex = -1;
  let previous: string[] | undefined;
  for (const line of markdown.split('\n')) {
    if (!line.trim().startsWith('|')) {
      previous = undefined;
      continue;
    }
    const cells = cellsOf(line);
    if (isSeparator(cells)) {
      statusIndex = (previous ?? []).findIndex(
        (cell) => cell.toLowerCase() === STATUS_COLUMN,
      );
    } else {
      const id = ID_CELL.exec(cells[0] ?? '')?.[1];
      if (id !== undefined) {
        rows.push({ id, absent: cells[statusIndex] === ABSENT });
      }
    }
    previous = cells;
  }
  return rows;
}
