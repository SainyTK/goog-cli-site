const COLUMN_GAP = "  ";

export function alignColumns(rows: string[][]): string[] {
  const widths = rows.reduce<number[]>((acc, row) => {
    row.forEach((cell, index) => {
      acc[index] = Math.max(acc[index] ?? 0, cell.length);
    });
    return acc;
  }, []);
  return rows.map((row) =>
    row
      .map((cell, index) =>
        index === row.length - 1 ? cell : cell.padEnd(widths[index]),
      )
      .join(COLUMN_GAP),
  );
}
