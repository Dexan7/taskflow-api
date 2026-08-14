import crypto from "node:crypto";

import * as columnService from "../columns/service.js";
import * as taskRepository from "./repository.js";

import type { CreateTaskInput, Task, UpdateTaskInput } from "./types.js";

export function getTasks(ownerId: string, columnId: string): Task[] | null {
  const column = columnService.getColumnByIdForOwner(columnId, ownerId);

  if (!column) {
    return null;
  }

  return taskRepository.findAllByColumnId(columnId);
}

export function createTask(
  ownerId: string,
  input: CreateTaskInput,
): Task | null {
  const column = columnService.getColumnByIdForOwner(input.columnId, ownerId);

  if (!column) {
    return null;
  }

  const tasks = taskRepository.findAllByColumnId(input.columnId);

  const task: Task = {
    id: crypto.randomUUID(),
    columnId: input.columnId,
    title: input.title.trim(),
    order: tasks.length,
  };

  if (input.description !== undefined) {
    task.description = input.description;
  }

  return taskRepository.save(task);
}

export function updateTask(
  ownerId: string,
  taskId: string,
  input: UpdateTaskInput,
): Task | null {
  const task = taskRepository.findById(taskId);

  if (!task) {
    return null;
  }

  const column = columnService.getColumnByIdForOwner(task.columnId, ownerId);

  if (!column) {
    return null;
  }

  if (input.title !== undefined) {
    task.title = input.title.trim();
  }

  if (input.description !== undefined) {
    task.description = input.description;
  }

  return taskRepository.update(task);
}

export function deleteTask(ownerId: string, taskId: string): boolean | null {
  const task = taskRepository.findById(taskId);

  if (!task) {
    return null;
  }

  const column = columnService.getColumnByIdForOwner(task.columnId, ownerId);

  if (!column) {
    return null;
  }

  return taskRepository.remove(taskId);
}

export function getTaskByIdForOwner(
  taskId: string,
  ownerId: string,
): Task | null {
  const task = taskRepository.findById(taskId);

  if (!task) {
    return null;
  }

  const column = columnService.getColumnByIdForOwner(task.columnId, ownerId);

  if (!column) {
    return null;
  }

  return task;
}
