import type { Project } from "./types.js";

const projects: Project[] = [];

export function findAllByOwnerId(ownerId: string): Project[] {
  return projects.filter((project) => project.ownerId === ownerId);
}

export function findById(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}

export function save(project: Project): Project {
  projects.push(project);
  return project;
}

export function remove(id: string): boolean {
  const index = projects.findIndex((project) => project.id === id);

  if (index === -1) {
    return false;
  }

  projects.splice(index, 1);
  return true;
}

export function update(project: Project): Project {
  const index = projects.findIndex((item) => item.id === project.id);

  if (index === -1) {
    throw new Error("Project not found");
  }

  projects[index] = project;

  return project;
}
