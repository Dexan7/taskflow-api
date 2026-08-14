import type { Board } from "./types.js";

const boards: Board[] = [];

export function findAllByProjectId(projectId: string): Board[] {
  return boards.filter((board) => board.projectId === projectId);
}

export function findById(id: string): Board | undefined {
  return boards.find((board) => board.id === id);
}

export function save(board: Board): Board {
  boards.push(board);
  return board;
}

export function update(board: Board): Board {
  const index = boards.findIndex((item) => item.id === board.id);

  if (index === -1) {
    return board;
  }

  boards[index] = board;

  return board;
}

export function remove(id: string): boolean {
  const index = boards.findIndex((board) => board.id === id);

  if (index === -1) {
    return false;
  }

  boards.splice(index, 1);

  return true;
}
