import type { Request, Response } from "express";

import * as projectService from "./service.js";
import type { CreateProjectInput, UpdateProjectInput } from "./types.js";

type ProjectParams = {
  projectId: string;
};

export async function getProjects(request: Request, response: Response) {
  const projects = await projectService.getProjects(request.user!.id);

  response.json({
    projects,
  });
}

export async function createProject(request: Request, response: Response) {
  const body = request.body as {
    name: string;
    description?: string;
  };

  const input: CreateProjectInput = {
    name: body.name,
  };

  if (body.description !== undefined) {
    input.description = body.description;
  }

  const project = await projectService.createProject(request.user!.id, input);

  response.status(201).json({
    project,
  });
}

export async function updateProject(
  request: Request<ProjectParams>,
  response: Response,
) {
  const { projectId } = request.params;

  if (Object.keys(request.body).length === 0) {
    response.status(400).json({
      message: "Nothing to update",
    });

    return;
  }

  const body = request.body as {
    name?: string;
    description?: string;
  };

  const input: UpdateProjectInput = {};

  if (body.name !== undefined) {
    input.name = body.name;
  }

  if (body.description !== undefined) {
    input.description = body.description;
  }

  const project = await projectService.updateProject(
    request.user!.id,
    projectId,
    input,
  );

  if (!project) {
    response.status(404).json({
      message: "Project not found",
    });

    return;
  }

  response.json({
    project,
  });
}

export async function deleteProject(
  request: Request<ProjectParams>,
  response: Response,
) {
  const { projectId } = request.params;

  const deleted = await projectService.deleteProject(
    request.user!.id,
    projectId,
  );

  if (!deleted) {
    response.status(404).json({
      message: "Project not found",
    });

    return;
  }

  response.sendStatus(204);
}
