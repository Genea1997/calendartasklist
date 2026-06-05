"use client";

import {
  PRIORITY_ACCENT_STYLES,
  PRIORITY_CARD_STYLES,
  PRIORITY_INDICATOR_STYLES,
  PRIORITY_LABELS,
} from "@/lib/priority";
import { formatDueDate } from "@/lib/tasks";
import type { Task } from "@/types/task";

type WeeklyTaskCardProps = {
  task: Task;
  isDragging: boolean;
  onDragStart: (taskId: string) => void;
  onDragEnd: () => void;
};

export default function WeeklyTaskCard({
  task,
  isDragging,
  onDragStart,
  onDragEnd,
}: WeeklyTaskCardProps) {
  return (
    <div
      draggable
      onDragStart={(event) => {
        event.dataTransfer.setData("text/plain", task.id);
        event.dataTransfer.effectAllowed = "move";
        onDragStart(task.id);
      }}
      onDragEnd={onDragEnd}
      className={`group cursor-grab rounded-xl border border-l-[3px] p-3 shadow-sm transition-all active:cursor-grabbing ${PRIORITY_CARD_STYLES[task.priority]} ${
        task.completed ? "opacity-60" : ""
      } ${
        isDragging
          ? "scale-[0.98] opacity-40 shadow-none"
          : "hover:-translate-y-0.5 hover:shadow-md"
      }`}
    >
      <div className="flex items-start gap-2">
        <span
          className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${PRIORITY_INDICATOR_STYLES[task.priority]}`}
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1">
          <p
            className={`text-sm font-medium leading-snug text-zinc-900 ${
              task.completed ? "line-through" : ""
            }`}
          >
            {task.title}
          </p>
          <p
            className={`mt-1 text-[11px] font-semibold uppercase tracking-wide ${PRIORITY_ACCENT_STYLES[task.priority]}`}
          >
            {task.priority} · {PRIORITY_LABELS[task.priority]}
          </p>
          {task.dueDate && (
            <p className="mt-1 text-[10px] font-medium text-zinc-400">
              Due {formatDueDate(task.dueDate)}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
