import * as projectRepository from "./repository.js";

import type {
  CreateProjectInput,
  Project,
  UpdateProjectInput,
} from "./types.js";

export async function getProjects(ownerId: string): Promise<Project[]> {
  return projectRepository.findAllByOwnerId(ownerId);
}

export async function createProject(
  ownerId: string,
  input: CreateProjectInput,
): Promise<Project> {
  return projectRepository.save(ownerId, input);
}

export async function updateProject(
  ownerId: string,
  projectId: string,
  input: UpdateProjectInput,
): Promise<Project | null> {
  const project = await projectRepository.findById(projectId);

  if (!project || project.ownerId !== ownerId) {
    return null;
  }

  return projectRepository.update(projectId, input);
}

export async function deleteProject(
  ownerId: string,
  projectId: string,
): Promise<boolean> {
  const project = await projectRepository.findById(projectId);

  if (!project || project.ownerId !== ownerId) {
    return false;
  }

  await projectRepository.remove(projectId);

  return true;
}

export async function getProjectByIdForOwner(
  projectId: string,
  ownerId: string,
): Promise<Project | null> {
  const project = await projectRepository.findById(projectId);

  if (!project || project.ownerId !== ownerId) {
    return null;
  }

  return project;
}
