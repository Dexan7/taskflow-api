import type { Task } from "./types.js";

const tasks: Task[] = [];

export function findAllByColumnId(columnId: string): Task[] {
  return tasks.filter((task) => task.columnId === columnId);
}

export function findById(id: string): Task | undefined {
  return tasks.find((task) => task.id === id);
}

export function save(task: Task): Task {
  tasks.push(task);

  return task;
}

export function update(task: Task): Task {
  const index = tasks.findIndex((item) => item.id === task.id);

  if (index === -1) {
    return task;
  }

  tasks[index] = task;

  return task;
}

export function remove(id: string): boolean {
  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    return false;
  }

  tasks.splice(index, 1);

  return true;
}
