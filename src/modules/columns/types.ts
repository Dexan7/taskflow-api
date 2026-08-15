export interface Column {
  id: string;
  boardId: string;
  name: string;
  order: number;
}

export interface CreateColumnInput {
  boardId: string;
  name: string;
}

export interface UpdateColumnInput {
  name?: string;
}

export interface ReorderColumnInput {
  id: string;
  order: number;
}
