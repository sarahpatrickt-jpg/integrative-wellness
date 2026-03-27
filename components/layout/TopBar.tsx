"use client";

import { useAuth } from "@/lib/hooks/useAuth";

export default function TopBar() {
  const { user, signOut } = useAuth();

  const initials = user?.displayName
    ? user.displayName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : user?.email?.charAt(0).toUpperCase() ?? "?";

  return (
    <header className="h-16 border-b border-[var(--glass-border)] bg-[var(--background-elevated)] flex items-center justify-between px-6 sticky top-0 z-10">
      <div />

      <div className="flex items-center gap-4">
        <span className="text-sm text-[var(--foreground-muted)]">
          {user?.displayName || user?.email}
        </span>

        <button
          onClick={signOut}
          className="text-xs text-[var(--foreground-dim)] hover:text-[var(--foreground-muted)] transition-colors cursor-pointer"
        >
          Sign out
        </button>

        <div className="w-8 h-8 rounded-full bg-[var(--accent-primary-muted)] text-[var(--accent-primary)] flex items-center justify-center text-xs font-medium">
          {initials}
        </div>
      </div>
    </header>
  );
}
