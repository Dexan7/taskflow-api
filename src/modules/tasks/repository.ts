import { prisma } from "../../db/prisma.js";

import type {
  CreateTaskInput,
  Task,
  UpdateTaskInput,
  ReorderTaskInput,
} from "./types.js";

function toTask(task: {
  id: string;
  columnId: string;
  title: string;
  description: string | null;
  order: number;
}): Task {
  const result: Task = {
    id: task.id,
    columnId: task.columnId,
    title: task.title,
    order: task.order,
  };

  if (task.description !== null) {
    result.description = task.description;
  }

  return result;
}

export async function findAllByColumnId(columnId: string): Promise<Task[]> {
  const tasks = await prisma.task.findMany({
    where: {
      columnId,
    },
    orderBy: {
      order: "asc",
    },
  });

  return tasks.map(toTask);
}

export async function findById(id: string): Promise<Task | null> {
  const task = await prisma.task.findUnique({
    where: {
      id,
    },
  });

  return task ? toTask(task) : null;
}

export async function save(
  input: CreateTaskInput,
  order: number,
): Promise<Task> {
  const task = await prisma.task.create({
    data: {
      columnId: input.columnId,
      title: input.title,
      description: input.description ?? null,
      order,
    },
  });

  return toTask(task);
}

export async function update(
  id: string,
  input: UpdateTaskInput,
): Promise<Task> {
  const data: {
    title?: string;
    description?: string;
  } = {};

  if (input.title !== undefined) {
    data.title = input.title;
  }

  if (input.description !== undefined) {
    data.description = input.description;
  }

  const task = await prisma.task.update({
    where: {
      id,
    },
    data,
  });

  return toTask(task);
}

export async function remove(id: string): Promise<void> {
  await prisma.task.delete({
    where: {
      id,
    },
  });
}

export async function reorder(tasks: ReorderTaskInput[]): Promise<void> {
  await prisma.$transaction(
    tasks.map((task) =>
      prisma.task.update({
        where: {
          id: task.id,
        },
        data: {
          columnId: task.columnId,
          order: task.order,
        },
      }),
    ),
  );
}
