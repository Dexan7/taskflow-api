import crypto from "node:crypto";

import * as boardService from "../boards/service.js";
import * as columnRepository from "./repository.js";

import type { Column, CreateColumnInput, UpdateColumnInput } from "./types.js";

export function getColumns(ownerId: string, boardId: string): Column[] | null {
  const board = boardService.getBoardByIdForOwner(boardId, ownerId);

  if (!board) {
    return null;
  }

  return columnRepository.findAllByBoardId(boardId);
}

export function createColumn(
  ownerId: string,
  input: CreateColumnInput,
): Column | null {
  const board = boardService.getBoardByIdForOwner(input.boardId, ownerId);

  if (!board) {
    return null;
  }

  const columns = columnRepository.findAllByBoardId(input.boardId);

  const column: Column = {
    id: crypto.randomUUID(),
    boardId: input.boardId,
    name: input.name.trim(),
    order: columns.length,
  };

  return columnRepository.save(column);
}

export function updateColumn(
  ownerId: string,
  columnId: string,
  input: UpdateColumnInput,
): Column | null {
  const column = columnRepository.findById(columnId);

  if (!column) {
    return null;
  }

  const board = boardService.getBoardByIdForOwner(column.boardId, ownerId);

  if (!board) {
    return null;
  }

  if (input.name !== undefined) {
    column.name = input.name.trim();
  }

  return columnRepository.update(column);
}

export function deleteColumn(
  ownerId: string,
  columnId: string,
): boolean | null {
  const column = columnRepository.findById(columnId);

  if (!column) {
    return null;
  }

  const board = boardService.getBoardByIdForOwner(column.boardId, ownerId);

  if (!board) {
    return null;
  }

  return columnRepository.remove(columnId);
}

export function getColumnByIdForOwner(
  columnId: string,
  ownerId: string,
): Column | null {
  const column = columnRepository.findById(columnId);

  if (!column) {
    return null;
  }

  const board = boardService.getBoardByIdForOwner(column.boardId, ownerId);

  if (!board) {
    return null;
  }

  return column;
}
