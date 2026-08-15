import { prisma } from "../../db/prisma.js";

import type {
  Board,
  CreateBoardInput,
  UpdateBoardInput,
  BoardDetails,
} from "./types.js";

export async function findAllByProjectId(projectId: string): Promise<Board[]> {
  return prisma.board.findMany({
    where: {
      projectId,
    },
    orderBy: {
      createdAt: "asc",
    },
  });
}

export async function findById(id: string): Promise<Board | null> {
  return prisma.board.findUnique({
    where: {
      id,
    },
  });
}

export async function save(input: CreateBoardInput): Promise<Board> {
  return prisma.board.create({
    data: {
      projectId: input.projectId,
      name: input.name,
    },
  });
}

export async function update(
  id: string,
  input: UpdateBoardInput,
): Promise<Board> {
  return prisma.board.update({
    where: {
      id,
    },
    data: input,
  });
}

export async function remove(id: string): Promise<void> {
  await prisma.board.delete({
    where: {
      id,
    },
  });
}

export async function findDetailsById(
  id: string,
): Promise<BoardDetails | null> {
  const board = await prisma.board.findUnique({
    where: {
      id,
    },
    include: {
      columns: {
        orderBy: {
          order: "asc",
        },
        include: {
          tasks: {
            orderBy: {
              order: "asc",
            },
          },
        },
      },
    },
  });

  if (!board) {
    return null;
  }

  return {
    id: board.id,
    name: board.name,
    projectId: board.projectId,
    columns: board.columns.map((column) => ({
      id: column.id,
      name: column.name,
      order: column.order,
      boardId: column.boardId,
      tasks: column.tasks.map((task) => ({
        id: task.id,
        title: task.title,
        ...(task.description !== null ? { description: task.description } : {}),
        order: task.order,
        columnId: task.columnId,
      })),
    })),
  };
}
