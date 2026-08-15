import * as boardRepository from "./repository.js";
import * as projectService from "../projects/service.js";

import type {
  Board,
  CreateBoardInput,
  UpdateBoardInput,
  BoardDetails,
} from "./types.js";

export async function getBoards(
  ownerId: string,
  projectId: string,
): Promise<Board[] | null> {
  const project = await projectService.getProjectByIdForOwner(
    projectId,
    ownerId,
  );

  if (!project) {
    return null;
  }

  return boardRepository.findAllByProjectId(projectId);
}

export async function createBoard(
  ownerId: string,
  input: CreateBoardInput,
): Promise<Board | null> {
  const project = await projectService.getProjectByIdForOwner(
    input.projectId,
    ownerId,
  );

  if (!project) {
    return null;
  }

  return boardRepository.save(input);
}

export async function updateBoard(
  ownerId: string,
  boardId: string,
  input: UpdateBoardInput,
): Promise<Board | null> {
  const board = await boardRepository.findById(boardId);

  if (!board) {
    return null;
  }

  const project = await projectService.getProjectByIdForOwner(
    board.projectId,
    ownerId,
  );

  if (!project) {
    return null;
  }

  return boardRepository.update(boardId, input);
}

export async function deleteBoard(
  ownerId: string,
  boardId: string,
): Promise<boolean> {
  const board = await boardRepository.findById(boardId);

  if (!board) {
    return false;
  }

  const project = await projectService.getProjectByIdForOwner(
    board.projectId,
    ownerId,
  );

  if (!project) {
    return false;
  }

  await boardRepository.remove(boardId);

  return true;
}

export async function getBoardByIdForOwner(
  boardId: string,
  ownerId: string,
): Promise<Board | null> {
  const board = await boardRepository.findById(boardId);

  if (!board) {
    return null;
  }

  const project = await projectService.getProjectByIdForOwner(
    board.projectId,
    ownerId,
  );

  if (!project) {
    return null;
  }

  return board;
}

export async function getBoardDetails(
  ownerId: string,
  boardId: string,
): Promise<BoardDetails | null> {
  const board = await boardRepository.findById(boardId);

  if (!board) {
    return null;
  }

  const project = await projectService.getProjectByIdForOwner(
    board.projectId,
    ownerId,
  );

  if (!project) {
    return null;
  }

  return boardRepository.findDetailsById(boardId);
}
