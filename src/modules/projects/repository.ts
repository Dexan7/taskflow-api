import { prisma } from "../../db/prisma.js";

import type {
  CreateProjectInput,
  Project,
  UpdateProjectInput,
} from "./types.js";

function toProject(project: {
  id: string;
  name: string;
  description: string | null;
  ownerId: string;
}): Project {
  return {
    id: project.id,
    name: project.name,
    description: project.description ?? "",
    ownerId: project.ownerId,
  };
}

export async function findAllByOwnerId(ownerId: string): Promise<Project[]> {
  const projects = await prisma.project.findMany({
    where: {
      ownerId,
    },
    orderBy: {
      createdAt: "asc",
    },
  });

  return projects.map(toProject);
}

export async function findById(id: string): Promise<Project | null> {
  const project = await prisma.project.findUnique({
    where: {
      id,
    },
  });

  return project ? toProject(project) : null;
}

export async function save(
  ownerId: string,
  input: CreateProjectInput,
): Promise<Project> {
  const project = await prisma.project.create({
    data: {
      ownerId,
      name: input.name,
      description: input.description ?? "",
    },
  });

  return toProject(project);
}

export async function update(
  id: string,
  input: UpdateProjectInput,
): Promise<Project> {
  const data: {
    name?: string;
    description?: string;
  } = {};

  if (input.name !== undefined) {
    data.name = input.name;
  }

  if (input.description !== undefined) {
    data.description = input.description;
  }

  const project = await prisma.project.update({
    where: {
      id,
    },
    data,
  });

  return toProject(project);
}

export async function remove(id: string): Promise<void> {
  await prisma.project.delete({
    where: {
      id,
    },
  });
}
