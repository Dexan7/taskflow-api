export interface Board {
  id: string;
  projectId: string;
  name: string;
}

export interface CreateBoardInput {
  projectId: string;
  name: string;
}

export interface UpdateBoardInput {
  name?: string;
}
