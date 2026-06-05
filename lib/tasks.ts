import { PRIORITY_ORDER } from "@/lib/priority";
import type { Task, TaskFilter } from "@/types/task";

function isToday(dateString: string): boolean {
  const today = new Date();
  const due = new Date(dateString + "T00:00:00");

  return (
    due.getFullYear() === today.getFullYear() &&
    due.getMonth() === today.getMonth() &&
    due.getDate() === today.getDate()
  );
}

export function sortTasks(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    const priorityDiff =
      PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
    if (priorityDiff !== 0) return priorityDiff;

    if (a.dueDate && b.dueDate) {
      const dateDiff = a.dueDate.localeCompare(b.dueDate);
      if (dateDiff !== 0) return dateDiff;
    } else if (a.dueDate && !b.dueDate) {
      return -1;
    } else if (!a.dueDate && b.dueDate) {
      return 1;
    }

    return b.createdAt.localeCompare(a.createdAt);
  });
}

export function filterTasksByDate(tasks: Task[], dateKey: string): Task[] {
  return tasks.filter((task) => task.dueDate === dateKey);
}

export function filterTasks(tasks: Task[], filter: TaskFilter): Task[] {
  switch (filter) {
    case "today":
      return tasks.filter((task) => task.dueDate && isToday(task.dueDate));
    case "high-priority":
      return tasks.filter(
        (task) => task.priority === "P1" || task.priority === "P2"
      );
    case "completed":
      return tasks.filter((task) => task.completed);
    default:
      return tasks;
  }
}

export function formatDueDate(dateString: string): string {
  return new Date(dateString + "T00:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
