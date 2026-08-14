import { prisma } from "../../db/prisma.js";

import type { Board, CreateBoardInput, UpdateBoardInput } from "./types.js";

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
