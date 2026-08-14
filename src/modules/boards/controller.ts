import type { Request, Response } from "express";

import * as boardService from "./service.js";

import type { CreateBoardInput, UpdateBoardInput } from "./types.js";

type ProjectParams = {
  projectId: string;
};

type BoardParams = {
  boardId: string;
};

export async function getBoards(
  request: Request<ProjectParams>,
  response: Response,
) {
  const { projectId } = request.params;

  const boards = await boardService.getBoards(request.user!.id, projectId);

  if (!boards) {
    response.status(404).json({
      message: "Project not found",
    });

    return;
  }

  response.json({
    boards,
  });
}

export async function createBoard(
  request: Request<ProjectParams>,
  response: Response,
) {
  const { projectId } = request.params;

  const { name } = request.body as {
    name?: string;
  };

  if (!name) {
    response.status(400).json({
      message: "Board name is required",
    });

    return;
  }

  const input: CreateBoardInput = {
    projectId,
    name,
  };

  const board = await boardService.createBoard(request.user!.id, input);

  if (!board) {
    response.status(404).json({
      message: "Project not found",
    });

    return;
  }

  response.status(201).json({
    board,
  });
}

export async function updateBoard(
  request: Request<BoardParams>,
  response: Response,
) {
  const { boardId } = request.params;

  const { name } = request.body as {
    name?: string;
  };

  if (name === undefined) {
    response.status(400).json({
      message: "Nothing to update",
    });

    return;
  }

  const input: UpdateBoardInput = {
    name,
  };

  const board = await boardService.updateBoard(
    request.user!.id,
    boardId,
    input,
  );

  if (!board) {
    response.status(404).json({
      message: "Board not found",
    });

    return;
  }

  response.json({
    board,
  });
}

export async function deleteBoard(
  request: Request<BoardParams>,
  response: Response,
) {
  const { boardId } = request.params;

  const deleted = await boardService.deleteBoard(request.user!.id, boardId);

  if (!deleted) {
    response.status(404).json({
      message: "Board not found",
    });

    return;
  }

  response.sendStatus(204);
}
