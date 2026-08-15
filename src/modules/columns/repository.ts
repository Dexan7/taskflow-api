import { prisma } from "../../db/prisma.js";

import type {
  Column,
  CreateColumnInput,
  UpdateColumnInput,
  ReorderColumnInput,
} from "./types.js";

export async function findAllByBoardId(boardId: string): Promise<Column[]> {
  return prisma.column.findMany({
    where: {
      boardId,
    },
    orderBy: {
      order: "asc",
    },
  });
}

export async function findById(id: string): Promise<Column | null> {
  return prisma.column.findUnique({
    where: {
      id,
    },
  });
}

export async function save(
  input: CreateColumnInput,
  order: number,
): Promise<Column> {
  return prisma.column.create({
    data: {
      boardId: input.boardId,
      name: input.name,
      order,
    },
  });
}

export async function update(
  id: string,
  input: UpdateColumnInput,
): Promise<Column> {
  return prisma.column.update({
    where: {
      id,
    },
    data: input,
  });
}

export async function remove(id: string): Promise<void> {
  await prisma.column.delete({
    where: {
      id,
    },
  });
}

export async function reorder(columns: ReorderColumnInput[]): Promise<void> {
  await prisma.$transaction(
    columns.map((column) =>
      prisma.column.update({
        where: {
          id: column.id,
        },
        data: {
          order: column.order,
        },
      }),
    ),
  );
}
