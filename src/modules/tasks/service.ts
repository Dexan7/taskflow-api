import * as columnService from "../columns/service.js";
import * as taskRepository from "./repository.js";

import type {
  CreateTaskInput,
  Task,
  UpdateTaskInput,
  ReorderTaskInput,
} from "./types.js";

export async function getTasks(
  ownerId: string,
  columnId: string,
): Promise<Task[] | null> {
  const column = await columnService.getColumnByIdForOwner(columnId, ownerId);

  if (!column) {
    return null;
  }

  return taskRepository.findAllByColumnId(columnId);
}

export async function createTask(
  ownerId: string,
  input: CreateTaskInput,
): Promise<Task | null> {
  const column = await columnService.getColumnByIdForOwner(
    input.columnId,
    ownerId,
  );

  if (!column) {
    return null;
  }

  const tasks = await taskRepository.findAllByColumnId(input.columnId);

  return taskRepository.save(input, tasks.length);
}

export async function updateTask(
  ownerId: string,
  taskId: string,
  input: UpdateTaskInput,
): Promise<Task | null> {
  const task = await taskRepository.findById(taskId);

  if (!task) {
    return null;
  }

  const column = await columnService.getColumnByIdForOwner(
    task.columnId,
    ownerId,
  );

  if (!column) {
    return null;
  }

  return taskRepository.update(taskId, input);
}

export async function deleteTask(
  ownerId: string,
  taskId: string,
): Promise<boolean> {
  const task = await taskRepository.findById(taskId);

  if (!task) {
    return false;
  }

  const column = await columnService.getColumnByIdForOwner(
    task.columnId,
    ownerId,
  );

  if (!column) {
    return false;
  }

  await taskRepository.remove(taskId);

  return true;
}

export async function getTaskByIdForOwner(
  taskId: string,
  ownerId: string,
): Promise<Task | null> {
  const task = await taskRepository.findById(taskId);

  if (!task) {
    return null;
  }

  const column = await columnService.getColumnByIdForOwner(
    task.columnId,
    ownerId,
  );

  if (!column) {
    return null;
  }

  return task;
}

export async function reorderTasks(
  ownerId: string,
  tasks: ReorderTaskInput[],
): Promise<boolean> {
  for (const task of tasks) {
    const existingTask = await getTaskByIdForOwner(task.id, ownerId);

    if (!existingTask) {
      return false;
    }

    const targetColumn = await columnService.getColumnByIdForOwner(
      task.columnId,
      ownerId,
    );

    if (!targetColumn) {
      return false;
    }
  }

  await taskRepository.reorder(tasks);

  return true;
}
