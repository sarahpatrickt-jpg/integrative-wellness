import {
  DEFAULT_MORNING_HABITS,
  DEFAULT_EVENING_HABITS,
} from "@/lib/types/habits";

export default function HabitsPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl mb-2">Soak & Scrub</h1>
      <p className="text-[var(--foreground-muted)] mb-8">
        Your foundational daily routines
      </p>

      {/* Morning Routine */}
      <div className="mb-8">
        <h2 className="text-lg mb-4 flex items-center gap-2">
          <span className="text-[var(--accent-warm)]">&#9788;</span>
          Morning Routine
        </h2>
        <div className="flex flex-col gap-2">
          {DEFAULT_MORNING_HABITS.map((habit) => (
            <div
              key={habit.id}
              className="glass-card-sm p-4 flex items-center gap-4"
            >
              <div className="w-6 h-6 rounded-md border-2 border-[var(--glass-border)] flex-shrink-0 cursor-pointer hover:border-[var(--accent-primary)] transition-colors" />
              <div className="flex-1">
                <p className="text-sm">{habit.name}</p>
                <p className="text-xs text-[var(--foreground-dim)]">
                  {habit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Evening Routine */}
      <div>
        <h2 className="text-lg mb-4 flex items-center gap-2">
          <span className="text-[var(--severity-info)]">&#9790;</span>
          Evening Routine
        </h2>
        <div className="flex flex-col gap-2">
          {DEFAULT_EVENING_HABITS.map((habit) => (
            <div
              key={habit.id}
              className="glass-card-sm p-4 flex items-center gap-4"
            >
              <div className="w-6 h-6 rounded-md border-2 border-[var(--glass-border)] flex-shrink-0 cursor-pointer hover:border-[var(--accent-primary)] transition-colors" />
              <div className="flex-1">
                <p className="text-sm">{habit.name}</p>
                <p className="text-xs text-[var(--foreground-dim)]">
                  {habit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
