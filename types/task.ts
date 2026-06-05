export type Priority = "P1" | "P2" | "P3" | "P4";

export type TaskFilter = "all" | "today" | "high-priority" | "completed";

export type Task = {
  id: string;
  title: string;
  dueDate?: string;
  priority: Priority;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
};
