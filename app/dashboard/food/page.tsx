export default function FoodPage() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl mb-2">Food Log</h1>
          <p className="text-[var(--foreground-muted)]">
            Today&apos;s nutrition with molecular precision
          </p>
        </div>
        <a
          href="/food/log"
          className="px-5 py-2.5 rounded-[var(--radius-md)] bg-[var(--accent-primary)] text-[var(--background)] text-sm font-medium hover:opacity-90 transition-opacity"
        >
          + Log Food
        </a>
      </div>

      {/* Daily Macro Summary */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {[
          { label: "Calories", value: "--", unit: "kcal" },
          { label: "Protein", value: "--", unit: "g" },
          { label: "Carbs", value: "--", unit: "g" },
          { label: "Fat", value: "--", unit: "g" },
        ].map((macro) => (
          <div key={macro.label} className="glass-card-sm p-4 text-center">
            <p className="text-xs text-[var(--foreground-dim)] mb-1">{macro.label}</p>
            <p className="text-2xl font-light">{macro.value}</p>
            <p className="text-xs text-[var(--foreground-dim)]">{macro.unit}</p>
          </div>
        ))}
      </div>

      <div className="glass-card p-12 text-center">
        <p className="text-[var(--foreground-dim)]">
          No food logged today. Start tracking to see your macro breakdown and genetic insights.
        </p>
      </div>
    </div>
  );
}
