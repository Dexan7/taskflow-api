export interface Project {
  id: string;
  name: string;
  description: string;
  ownerId: string;
}

export interface CreateProjectInput {
  name: string;
  description?: string;
}

export interface UpdateProjectInput {
  name?: string;
  description?: string;
}
