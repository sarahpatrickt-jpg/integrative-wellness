"use client";

import { useAuth } from "@/lib/hooks/useAuth";

export default function DashboardPage() {
  const { user } = useAuth();

  const firstName = user?.displayName?.split(" ")[0] || "there";

  return (
    <div className="max-w-6xl mx-auto">
      {/* Greeting */}
      <div className="mb-8">
        <h1 className="text-3xl mb-1">
          Good {getTimeOfDay()}, {firstName}
        </h1>
        <p className="text-[var(--foreground-muted)]">
          Here&apos;s your biological momentum snapshot
        </p>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="glass-card p-6">
          <p className="text-xs uppercase tracking-wider text-[var(--foreground-dim)] mb-2">
            Battery Level
          </p>
          <div className="flex items-end gap-2">
            <span className="text-4xl font-light text-[var(--accent-primary)]">
              --
            </span>
            <span className="text-[var(--foreground-dim)] text-sm mb-1">
              / 100
            </span>
          </div>
          <p className="text-xs text-[var(--foreground-dim)] mt-2">
            Log your first day to see your score
          </p>
        </div>

        <div className="glass-card p-6">
          <p className="text-xs uppercase tracking-wider text-[var(--foreground-dim)] mb-2">
            Tomorrow&apos;s Forecast
          </p>
          <div className="flex items-end gap-2">
            <span className="text-4xl font-light text-[var(--foreground-muted)]">
              --
            </span>
          </div>
          <p className="text-xs text-[var(--foreground-dim)] mt-2">
            Complete today&apos;s inputs to unlock
          </p>
        </div>

        <div className="glass-card p-6">
          <p className="text-xs uppercase tracking-wider text-[var(--foreground-dim)] mb-2">
            Safety Status
          </p>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[var(--foreground-dim)]" />
            <span className="text-sm text-[var(--foreground-muted)]">
              No data yet
            </span>
          </div>
          <p className="text-xs text-[var(--foreground-dim)] mt-2">
            Upload blood work to activate
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <h2 className="text-xl mb-4">Get Started</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <QuickAction
          title="Upload Blood Work"
          description="Scan your lab results with AI"
          href="/dashboard/biomarkers/upload"
          color="var(--accent-primary)"
        />
        <QuickAction
          title="Log Food"
          description="Track macros with genetic insights"
          href="/dashboard/food/log"
          color="var(--accent-warm)"
        />
        <QuickAction
          title="Morning Habits"
          description="Check off your Soak & Scrub routine"
          href="/dashboard/habits"
          color="var(--severity-info)"
        />
        <QuickAction
          title="Upload Genetics"
          description="Import your DNA blueprint"
          href="/dashboard/genetics"
          color="var(--severity-caution)"
        />
      </div>
    </div>
  );
}

function QuickAction({
  title,
  description,
  href,
  color,
}: {
  title: string;
  description: string;
  href: string;
  color: string;
}) {
  return (
    <a
      href={href}
      className="glass-card-sm p-5 group hover:border-[color:var(--border-color)] transition-colors block"
      style={{ "--border-color": color } as React.CSSProperties}
    >
      <div
        className="w-2 h-2 rounded-full mb-3"
        style={{ backgroundColor: color }}
      />
      <h3 className="text-sm font-sans font-medium mb-1">{title}</h3>
      <p className="text-xs text-[var(--foreground-dim)]">{description}</p>
    </a>
  );
}

function getTimeOfDay(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "morning";
  if (hour < 17) return "afternoon";
  return "evening";
}
