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

export interface BoardDetails {
  id: string;
  name: string;
  projectId: string;
  columns: {
    id: string;
    name: string;
    order: number;
    boardId: string;
    tasks: {
      id: string;
      title: string;
      description?: string;
      order: number;
      columnId: string;
    }[];
  }[];
}
