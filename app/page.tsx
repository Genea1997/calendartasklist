import TaskPlanner from "@/components/TaskPlanner";

export default function Home() {
  return (
    <div className="min-h-full bg-gradient-to-b from-zinc-50 to-zinc-100/80">
      <main className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Task Planner
          </h1>
          <p className="mt-2 text-zinc-500">
            Capture tasks, prioritize work, and plan your week.
          </p>
        </header>

        <div className="rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-sm sm:p-8">
          <TaskPlanner />
        </div>
      </main>
    </div>
  );
}
