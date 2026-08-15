export interface Task {
  id: string;
  columnId: string;

  title: string;
  description?: string;

  order: number;
}

export interface CreateTaskInput {
  columnId: string;
  title: string;
  description?: string;
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
}

export interface ReorderTaskInput {
  id: string;
  columnId: string;
  order: number;
}
