import { PRIORITY_BORDER_STYLES, PRIORITY_INDICATOR_STYLES } from "@/lib/priority";
import { formatDueDate } from "@/lib/tasks";
import type { Task } from "@/types/task";
import PriorityBadge from "./PriorityBadge";

type TaskItemProps = {
  task: Task;
  onToggleComplete: (id: string) => void;
};

export default function TaskItem({ task, onToggleComplete }: TaskItemProps) {
  return (
    <li
      className={`flex items-start gap-3 rounded-lg border border-zinc-200 border-l-4 bg-white px-4 py-3 shadow-sm transition-opacity ${PRIORITY_BORDER_STYLES[task.priority]} ${
        task.completed ? "opacity-60" : ""
      }`}
    >
      <span
        className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${PRIORITY_INDICATOR_STYLES[task.priority]}`}
        aria-hidden="true"
      />

      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggleComplete(task.id)}
        aria-label={`Mark "${task.title}" as ${task.completed ? "incomplete" : "complete"}`}
        className="mt-0.5 h-4 w-4 shrink-0 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-400"
      />

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`font-medium text-zinc-900 ${
              task.completed ? "line-through" : ""
            }`}
          >
            {task.title}
          </span>
          <PriorityBadge priority={task.priority} />
        </div>

        {task.dueDate && (
          <p className="mt-1 text-sm text-zinc-500">
            Due {formatDueDate(task.dueDate)}
          </p>
        )}
      </div>
    </li>
  );
}
