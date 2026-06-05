"use client";

import { useMemo, useState } from "react";
import { filterTasks, filterTasksByDate, sortTasks } from "@/lib/tasks";
import type { Priority, Task, TaskFilter } from "@/types/task";
import TaskFilters from "./TaskFilters";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import WeeklyCalendar from "./WeeklyCalendar";

const EMPTY_FILTER_MESSAGES: Record<TaskFilter, string> = {
  all: "No tasks yet. Add one above to get started.",
  today: "No tasks due today.",
  "high-priority": "No high-priority tasks.",
  completed: "No completed tasks yet.",
};

export default function TaskPlanner() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activeFilter, setActiveFilter] = useState<TaskFilter>("all");
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const visibleTasks = useMemo(() => {
    let filtered = filterTasks(tasks, activeFilter);

    if (selectedDate) {
      filtered = filterTasksByDate(filtered, selectedDate);
    }

    return sortTasks(filtered);
  }, [tasks, activeFilter, selectedDate]);

  const emptyMessage = selectedDate
    ? "No tasks due on this date."
    : EMPTY_FILTER_MESSAGES[activeFilter];

  function handleAddTask(title: string, priority: Priority, dueDate?: string) {
    const now = new Date().toISOString();

    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      priority,
      dueDate,
      completed: false,
      createdAt: now,
      updatedAt: now,
    };

    setTasks((prev) => [newTask, ...prev]);
  }

  function handleToggleComplete(id: string) {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task;

        return {
          ...task,
          completed: !task.completed,
          updatedAt: new Date().toISOString(),
        };
      })
    );
  }

  function handleMoveTask(taskId: string, dueDate: string | undefined) {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task;
        if (task.dueDate === dueDate) return task;

        return {
          ...task,
          dueDate,
          updatedAt: new Date().toISOString(),
        };
      })
    );
  }

  return (
    <div className="space-y-8">
      <TaskForm onAddTask={handleAddTask} selectedDate={selectedDate} />

      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
            Your tasks
          </h2>
          <TaskFilters
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />
        </div>

        <TaskList
          tasks={visibleTasks}
          onToggleComplete={handleToggleComplete}
          emptyMessage={emptyMessage}
        />
      </section>

      <WeeklyCalendar
        tasks={tasks}
        selectedDate={selectedDate}
        onDateSelect={setSelectedDate}
        onMoveTask={handleMoveTask}
      />
    </div>
  );
}
