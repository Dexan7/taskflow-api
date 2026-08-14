import type { Request, Response } from "express";

import * as columnService from "./service.js";

import type { CreateColumnInput, UpdateColumnInput } from "./types.js";

type BoardParams = {
  boardId: string;
};

type ColumnParams = {
  columnId: string;
};

export async function getColumns(
  request: Request<BoardParams>,
  response: Response,
) {
  const { boardId } = request.params;

  const columns = await columnService.getColumns(request.user!.id, boardId);

  if (!columns) {
    response.status(404).json({
      message: "Board not found",
    });

    return;
  }

  response.json({
    columns,
  });
}

export async function createColumn(
  request: Request<BoardParams>,
  response: Response,
) {
  const { boardId } = request.params;

  const { name } = request.body as {
    name?: string;
  };

  if (!name) {
    response.status(400).json({
      message: "Column name is required",
    });

    return;
  }

  const input: CreateColumnInput = {
    boardId,
    name,
  };

  const column = await columnService.createColumn(request.user!.id, input);

  if (!column) {
    response.status(404).json({
      message: "Board not found",
    });

    return;
  }

  response.status(201).json({
    column,
  });
}

export async function updateColumn(
  request: Request<ColumnParams>,
  response: Response,
) {
  const { columnId } = request.params;

  const { name } = request.body as {
    name?: string;
  };

  if (name === undefined) {
    response.status(400).json({
      message: "Nothing to update",
    });

    return;
  }

  const input: UpdateColumnInput = {
    name,
  };

  const column = await columnService.updateColumn(
    request.user!.id,
    columnId,
    input,
  );

  if (!column) {
    response.status(404).json({
      message: "Column not found",
    });

    return;
  }

  response.json({
    column,
  });
}

export async function deleteColumn(
  request: Request<ColumnParams>,
  response: Response,
) {
  const { columnId } = request.params;

  const deleted = await columnService.deleteColumn(request.user!.id, columnId);

  if (!deleted) {
    response.status(404).json({
      message: "Column not found",
    });

    return;
  }

  response.sendStatus(204);
}
