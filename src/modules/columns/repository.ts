import type { Column } from "./types.js";

const columns: Column[] = [];

export function findAllByBoardId(boardId: string): Column[] {
  return columns.filter((column) => column.boardId === boardId);
}

export function findById(id: string): Column | undefined {
  return columns.find((column) => column.id === id);
}

export function save(column: Column): Column {
  columns.push(column);
  return column;
}

export function update(column: Column): Column {
  const index = columns.findIndex((item) => item.id === column.id);

  if (index === -1) {
    return column;
  }

  columns[index] = column;
  return column;
}

export function remove(id: string): boolean {
  const index = columns.findIndex((column) => column.id === id);

  if (index === -1) {
    return false;
  }

  columns.splice(index, 1);
  return true;
}
