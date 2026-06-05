"use client";

import { DragEvent, useMemo, useState } from "react";
import {
  UNSCHEDULED_DROP_KEY,
  addDays,
  getWeekDays,
  getWeekRangeLabel,
  getWeekStart,
  isSameDateKey,
  isTodayDateKey,
  toDateKey,
} from "@/lib/dates";
import { PRIORITY_ORDER } from "@/lib/priority";
import type { Task } from "@/types/task";
import WeeklyTaskCard from "./WeeklyTaskCard";

type WeeklyCalendarProps = {
  tasks: Task[];
  selectedDate: string | null;
  onDateSelect: (dateKey: string | null) => void;
  onMoveTask: (taskId: string, dueDate: string | undefined) => void;
};

const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function sortColumnTasks(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    const priorityDiff =
      PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
    if (priorityDiff !== 0) return priorityDiff;

    return b.createdAt.localeCompare(a.createdAt);
  });
}

export default function WeeklyCalendar({
  tasks,
  selectedDate,
  onDateSelect,
  onMoveTask,
}: WeeklyCalendarProps) {
  const [weekStart, setWeekStart] = useState(() => getWeekStart(new Date()));
  const [draggingTaskId, setDraggingTaskId] = useState<string | null>(null);
  const [dragOverKey, setDragOverKey] = useState<string | null>(null);

  const weekDays = useMemo(() => getWeekDays(weekStart), [weekStart]);

  const tasksByDay = useMemo(() => {
    const grouped: Record<string, Task[]> = {
      [UNSCHEDULED_DROP_KEY]: [],
    };

    for (const day of weekDays) {
      grouped[toDateKey(day)] = [];
    }

    for (const task of tasks) {
      if (!task.dueDate) {
        grouped[UNSCHEDULED_DROP_KEY].push(task);
        continue;
      }

      const dateKey = task.dueDate;
      if (grouped[dateKey]) {
        grouped[dateKey].push(task);
      } else {
        grouped[UNSCHEDULED_DROP_KEY].push(task);
      }
    }

    for (const key of Object.keys(grouped)) {
      grouped[key] = sortColumnTasks(grouped[key]);
    }

    return grouped;
  }, [tasks, weekDays]);

  function goToPreviousWeek() {
    setWeekStart((current) => addDays(current, -7));
  }

  function goToNextWeek() {
    setWeekStart((current) => addDays(current, 7));
  }

  function goToToday() {
    setWeekStart(getWeekStart(new Date()));
  }

  function handleDragOver(event: DragEvent<HTMLDivElement>, dropKey: string) {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    setDragOverKey(dropKey);
  }

  function handleDrop(event: DragEvent<HTMLDivElement>, dropKey: string) {
    event.preventDefault();

    const taskId = event.dataTransfer.getData("text/plain");
    if (!taskId) return;

    const dueDate =
      dropKey === UNSCHEDULED_DROP_KEY ? undefined : dropKey;

    onMoveTask(taskId, dueDate);
    setDraggingTaskId(null);
    setDragOverKey(null);
  }

  function handleDragEnd() {
    setDraggingTaskId(null);
    setDragOverKey(null);
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-zinc-200/80 bg-gradient-to-br from-zinc-50 via-white to-indigo-50/30 shadow-lg shadow-zinc-200/50">
      <div className="border-b border-zinc-200/70 bg-white/70 px-5 py-4 backdrop-blur-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-zinc-900">
              Weekly view
            </h2>
            <p className="mt-0.5 text-sm text-zinc-500">
              Drag tasks between days to reschedule
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goToPreviousWeek}
              aria-label="Previous week"
              className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-600 shadow-sm transition hover:bg-zinc-50"
            >
              ←
            </button>
            <span className="min-w-44 text-center text-sm font-medium text-zinc-800">
              {getWeekRangeLabel(weekStart)}
            </span>
            <button
              type="button"
              onClick={goToNextWeek}
              aria-label="Next week"
              className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-600 shadow-sm transition hover:bg-zinc-50"
            >
              →
            </button>
            <button
              type="button"
              onClick={goToToday}
              className="rounded-lg bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white shadow-sm transition hover:bg-zinc-800"
            >
              Today
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto p-4">
        <div className="flex min-w-[920px] gap-3">
          <div
            onDragOver={(event) => handleDragOver(event, UNSCHEDULED_DROP_KEY)}
            onDragLeave={() => setDragOverKey(null)}
            onDrop={(event) => handleDrop(event, UNSCHEDULED_DROP_KEY)}
            className={`flex w-44 shrink-0 flex-col rounded-xl border-2 border-dashed transition-all ${
              dragOverKey === UNSCHEDULED_DROP_KEY
                ? "border-indigo-400 bg-indigo-50/80"
                : "border-zinc-200 bg-zinc-100/50"
            }`}
          >
            <div className="border-b border-zinc-200/80 px-3 py-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                Inbox
              </p>
              <p className="mt-0.5 text-[11px] text-zinc-400">
                Unscheduled or outside this week
              </p>
              <p className="mt-0.5 text-lg font-semibold text-zinc-800">
                {tasksByDay[UNSCHEDULED_DROP_KEY].length}
              </p>
            </div>
            <div className="flex min-h-[320px] flex-1 flex-col gap-2 p-2">
              {tasksByDay[UNSCHEDULED_DROP_KEY].map((task) => (
                <WeeklyTaskCard
                  key={task.id}
                  task={task}
                  isDragging={draggingTaskId === task.id}
                  onDragStart={setDraggingTaskId}
                  onDragEnd={handleDragEnd}
                />
              ))}
            </div>
          </div>

          {weekDays.map((date) => {
            const dateKey = toDateKey(date);
            const isToday = isTodayDateKey(dateKey);
            const isSelected =
              selectedDate !== null && isSameDateKey(selectedDate, dateKey);
            const dayTasks = tasksByDay[dateKey] ?? [];
            const isDragOver = dragOverKey === dateKey;

            return (
              <div
                key={dateKey}
                onDragOver={(event) => handleDragOver(event, dateKey)}
                onDragLeave={() => setDragOverKey(null)}
                onDrop={(event) => handleDrop(event, dateKey)}
                className={`flex min-w-0 flex-1 flex-col rounded-xl border transition-all ${
                  isDragOver
                    ? "border-indigo-400 bg-indigo-50/60 shadow-inner"
                    : isSelected
                      ? "border-indigo-300 bg-indigo-50/40 shadow-md"
                      : isToday
                        ? "border-indigo-200 bg-white shadow-md ring-1 ring-indigo-100"
                        : "border-zinc-200/80 bg-white/80 shadow-sm"
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    onDateSelect(
                      isSelected ? null : dateKey
                    )
                  }
                  className="border-b border-zinc-100 px-3 py-3 text-left transition hover:bg-zinc-50/80"
                >
                  <p
                    className={`text-xs font-semibold uppercase tracking-wide ${
                      isToday ? "text-indigo-600" : "text-zinc-500"
                    }`}
                  >
                    {WEEKDAY_LABELS[date.getDay()]}
                  </p>
                  <div className="mt-1 flex items-center justify-between">
                    <span
                      className={`text-xl font-bold ${
                        isToday ? "text-indigo-700" : "text-zinc-900"
                      }`}
                    >
                      {date.getDate()}
                    </span>
                    {dayTasks.length > 0 && (
                      <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-600">
                        {dayTasks.length}
                      </span>
                    )}
                  </div>
                </button>

                <div className="flex min-h-[320px] flex-1 flex-col gap-2 p-2">
                  {dayTasks.length === 0 ? (
                    <div
                      className={`flex flex-1 items-center justify-center rounded-lg border border-dashed p-4 text-center text-xs ${
                        isDragOver
                          ? "border-indigo-300 text-indigo-500"
                          : "border-zinc-200 text-zinc-400"
                      }`}
                    >
                      Drop tasks here
                    </div>
                  ) : (
                    dayTasks.map((task) => (
                      <WeeklyTaskCard
                        key={task.id}
                        task={task}
                        isDragging={draggingTaskId === task.id}
                        onDragStart={setDraggingTaskId}
                        onDragEnd={handleDragEnd}
                      />
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap gap-4 border-t border-zinc-200/70 bg-white/60 px-5 py-3 text-xs text-zinc-500">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-red-500" />
          Critical
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-orange-500" />
          Important
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-yellow-400" />
          Normal
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-sky-400" />
          Low
        </span>
      </div>
    </section>
  );
}
