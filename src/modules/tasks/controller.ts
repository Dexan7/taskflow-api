import type { Request, Response } from "express";

import * as taskService from "./service.js";

import type { CreateTaskInput, UpdateTaskInput } from "./types.js";

type ColumnParams = {
  columnId: string;
};

type TaskParams = {
  taskId: string;
};

export async function getTasks(
  request: Request<ColumnParams>,
  response: Response,
) {
  const { columnId } = request.params;

  const tasks = await taskService.getTasks(request.user!.id, columnId);

  if (!tasks) {
    response.status(404).json({
      message: "Column not found",
    });

    return;
  }

  response.json({
    tasks,
  });
}

export async function createTask(
  request: Request<ColumnParams>,
  response: Response,
) {
  const { columnId } = request.params;

  const body = request.body as Omit<CreateTaskInput, "columnId">;

  const task = await taskService.createTask(request.user!.id, {
    columnId,
    ...body,
  });

  if (!task) {
    response.status(404).json({
      message: "Column not found",
    });

    return;
  }

  response.status(201).json({
    task,
  });
}

export async function updateTask(
  request: Request<TaskParams>,
  response: Response,
) {
  const { taskId } = request.params;

  const input = request.body as UpdateTaskInput;

  const task = await taskService.updateTask(request.user!.id, taskId, input);

  if (!task) {
    response.status(404).json({
      message: "Task not found",
    });

    return;
  }

  response.json({
    task,
  });
}

export async function deleteTask(
  request: Request<TaskParams>,
  response: Response,
) {
  const { taskId } = request.params;

  const deleted = await taskService.deleteTask(request.user!.id, taskId);

  if (!deleted) {
    response.status(404).json({
      message: "Task not found",
    });

    return;
  }

  response.sendStatus(204);
}
