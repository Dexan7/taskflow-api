import type { Request, Response } from "express";

import * as taskService from "./service.js";

import type { CreateTaskInput, UpdateTaskInput } from "./types.js";

type ColumnParams = {
  columnId: string;
};

type TaskParams = {
  taskId: string;
};

export function getTasks(request: Request<ColumnParams>, response: Response) {
  const { columnId } = request.params;

  const tasks = taskService.getTasks(request.user!.id, columnId);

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

export function createTask(request: Request<ColumnParams>, response: Response) {
  const { columnId } = request.params;

  const { title, description } = request.body as {
    title?: string;
    description?: string;
  };

  if (!title) {
    response.status(400).json({
      message: "Task title is required",
    });

    return;
  }

  const input: CreateTaskInput = {
    columnId,
    title,
  };

  if (description !== undefined) {
    input.description = description;
  }

  const task = taskService.createTask(request.user!.id, input);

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

export function updateTask(request: Request<TaskParams>, response: Response) {
  const { taskId } = request.params;

  const { title, description } = request.body as {
    title?: string;
    description?: string;
  };

  if (title === undefined && description === undefined) {
    response.status(400).json({
      message: "Nothing to update",
    });

    return;
  }

  const input: UpdateTaskInput = {};

  if (title !== undefined) {
    input.title = title;
  }

  if (description !== undefined) {
    input.description = description;
  }

  const task = taskService.updateTask(request.user!.id, taskId, input);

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

export function deleteTask(request: Request<TaskParams>, response: Response) {
  const { taskId } = request.params;

  const deleted = taskService.deleteTask(request.user!.id, taskId);

  if (!deleted) {
    response.status(404).json({
      message: "Task not found",
    });

    return;
  }

  response.sendStatus(204);
}
