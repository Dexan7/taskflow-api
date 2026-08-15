import type { Request, Response } from "express";

import * as boardService from "./service.js";
import type { CreateBoardInput, UpdateBoardInput } from "./types.js";

type BoardParams = {
  boardId: string;
};

type ProjectParams = {
  projectId: string;
};

export async function getBoards(request: Request, response: Response) {
  const { projectId } = request.query as {
    projectId: string;
  };

  const boards = await boardService.getBoards(request.user!.id, projectId);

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
    name: string;
  };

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
  if (Object.keys(request.body).length === 0) {
    response.status(400).json({
      message: "Nothing to update",
    });

    return;
  }

  const body = request.body as {
    name?: string;
  };

  const input: UpdateBoardInput = {};

  if (body.name !== undefined) {
    input.name = body.name;
  }

  const board = await boardService.updateBoard(
    request.user!.id,
    request.params.boardId,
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
  const deleted = await boardService.deleteBoard(
    request.user!.id,
    request.params.boardId,
  );

  if (!deleted) {
    response.status(404).json({
      message: "Board not found",
    });

    return;
  }

  response.sendStatus(204);
}

export async function getBoard(
  request: Request<BoardParams>,
  response: Response,
) {
  const { boardId } = request.params;

  const board = await boardService.getBoardDetails(request.user!.id, boardId);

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
