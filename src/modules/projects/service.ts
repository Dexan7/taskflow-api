import type {
  CreateProjectInput,
  Project,
  UpdateProjectInput,
} from "./types.js";
import * as projectRepository from "./repository.js";
import { createId } from "../../shared/id.js";

export function getProjects(ownerId: string): Project[] {
  return projectRepository.findAllByOwnerId(ownerId);
}

export function createProject(
  ownerId: string,
  input: CreateProjectInput,
): Project {
  const project: Project = {
    id: createId(),
    name: input.name.trim(),
    description: input.description?.trim() ?? "",
    ownerId,
  };

  return projectRepository.save(project);
}

export function updateProject(
  ownerId: string,
  projectId: string,
  input: UpdateProjectInput,
): Project | null {
  const project = projectRepository.findById(projectId);

  if (!project || project.ownerId !== ownerId) {
    return null;
  }

  if (input.name !== undefined) {
    project.name = input.name.trim();
  }

  if (input.description !== undefined) {
    project.description = input.description.trim();
  }

  return projectRepository.update(project);
}

export function deleteProject(ownerId: string, projectId: string) {
  const project = projectRepository.findById(projectId);

  if (!project || project.ownerId !== ownerId) {
    return null;
  }

  return projectRepository.remove(projectId);
}

export function getProjectByIdForOwner(
  projectId: string,
  ownerId: string,
): Project | null {
  const project = projectRepository.findById(projectId);

  if (!project || project.ownerId !== ownerId) {
    return null;
  }

  return project;
}
