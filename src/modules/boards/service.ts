import crypto from "node:crypto";

import * as boardRepository from "./repository.js";
import * as projectService from "../projects/service.js";

import type { Board, CreateBoardInput, UpdateBoardInput } from "./types.js";

export function getBoards(ownerId: string, projectId: string): Board[] | null {
  const project = projectService.getProjectByIdForOwner(projectId, ownerId);

  if (!project) {
    return null;
  }

  return boardRepository.findAllByProjectId(projectId);
}

export function createBoard(
  ownerId: string,
  input: CreateBoardInput,
): Board | null {
  const project = projectService.getProjectByIdForOwner(
    input.projectId,
    ownerId,
  );

  if (!project) {
    return null;
  }

  const board: Board = {
    id: crypto.randomUUID(),
    projectId: input.projectId,
    name: input.name.trim(),
  };

  return boardRepository.save(board);
}

export function updateBoard(
  ownerId: string,
  boardId: string,
  input: UpdateBoardInput,
): Board | null {
  const board = boardRepository.findById(boardId);

  if (!board) {
    return null;
  }

  const project = projectService.getProjectByIdForOwner(
    board.projectId,
    ownerId,
  );

  if (!project) {
    return null;
  }

  if (input.name !== undefined) {
    board.name = input.name.trim();
  }

  return boardRepository.update(board);
}

export function deleteBoard(ownerId: string, boardId: string): boolean | null {
  const board = boardRepository.findById(boardId);

  if (!board) {
    return null;
  }

  const project = projectService.getProjectByIdForOwner(
    board.projectId,
    ownerId,
  );

  if (!project) {
    return null;
  }

  return boardRepository.remove(boardId);
}

export function getBoardByIdForOwner(
  boardId: string,
  ownerId: string,
): Board | null {
  const board = boardRepository.findById(boardId);

  if (!board) {
    return null;
  }

  const project = projectService.getProjectByIdForOwner(
    board.projectId,
    ownerId,
  );

  if (!project) {
    return null;
  }

  return board;
}
