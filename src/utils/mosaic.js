const TEMPLATES = {
  1: { rows: 7, cells: [[1, 12, 0, 7]] },
  2: { rows: 4, cells: [[1, 6, 0, 4], [7, 6, 0, 4]] },
  3: { rows: 6, cells: [[1, 8, 0, 6], [9, 4, 0, 3], [9, 4, 3, 3]] },
  4: { rows: 6, cells: [[1, 8, 0, 6], [9, 4, 0, 2], [9, 4, 2, 2], [9, 4, 4, 2]] },
  5: { rows: 7, cells: [[1, 6, 0, 4], [7, 6, 0, 4], [1, 4, 4, 3], [5, 4, 4, 3], [9, 4, 4, 3]] },
  6: { rows: 6, cells: [[1, 4, 0, 3], [5, 4, 0, 3], [9, 4, 0, 3], [1, 4, 3, 3], [5, 4, 3, 3], [9, 4, 3, 3]] },
};

const cache = new Map();

const build = (count) => {
  const styles = [];
  let row = 1;
  let block = 0;
  let left = count;
  while (left > 0) {
    const size = left > 6 ? 4 : left;
    const { rows, cells } = TEMPLATES[size];
    cells.forEach(([col, colSpan, offset, rowSpan]) => {
      const start = block % 2 ? 14 - col - colSpan : col;
      styles.push({ gridColumn: `${start} / span ${colSpan}`, gridRow: `${row + offset} / span ${rowSpan}` });
    });
    row += rows;
    left -= size;
    block += 1;
  }
  return styles;
};

export const mosaicStyles = (count) => {
  if (!cache.has(count)) cache.set(count, build(count));
  return cache.get(count);
};