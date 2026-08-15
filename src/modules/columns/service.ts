import * as boardService from "../boards/service.js";
import * as columnRepository from "./repository.js";

import type {
  Column,
  CreateColumnInput,
  UpdateColumnInput,
  ReorderColumnInput,
} from "./types.js";

export async function getColumns(
  ownerId: string,
  boardId: string,
): Promise<Column[] | null> {
  const board = await boardService.getBoardByIdForOwner(boardId, ownerId);

  if (!board) {
    return null;
  }

  return columnRepository.findAllByBoardId(boardId);
}

export async function createColumn(
  ownerId: string,
  input: CreateColumnInput,
): Promise<Column | null> {
  const board = await boardService.getBoardByIdForOwner(input.boardId, ownerId);

  if (!board) {
    return null;
  }

  const columns = await columnRepository.findAllByBoardId(input.boardId);

  return columnRepository.save(input, columns.length);
}

export async function updateColumn(
  ownerId: string,
  columnId: string,
  input: UpdateColumnInput,
): Promise<Column | null> {
  const column = await columnRepository.findById(columnId);

  if (!column) {
    return null;
  }

  const board = await boardService.getBoardByIdForOwner(
    column.boardId,
    ownerId,
  );

  if (!board) {
    return null;
  }

  return columnRepository.update(columnId, input);
}

export async function deleteColumn(
  ownerId: string,
  columnId: string,
): Promise<boolean> {
  const column = await columnRepository.findById(columnId);

  if (!column) {
    return false;
  }

  const board = await boardService.getBoardByIdForOwner(
    column.boardId,
    ownerId,
  );

  if (!board) {
    return false;
  }

  await columnRepository.remove(columnId);

  return true;
}

export async function getColumnByIdForOwner(
  columnId: string,
  ownerId: string,
): Promise<Column | null> {
  const column = await columnRepository.findById(columnId);

  if (!column) {
    return null;
  }

  const board = await boardService.getBoardByIdForOwner(
    column.boardId,
    ownerId,
  );

  if (!board) {
    return null;
  }

  return column;
}

export async function reorderColumns(
  ownerId: string,
  columns: ReorderColumnInput[],
): Promise<boolean> {
  for (const column of columns) {
    const existingColumn = await getColumnByIdForOwner(column.id, ownerId);

    if (!existingColumn) {
      return false;
    }
  }

  await columnRepository.reorder(columns);

  return true;
}
