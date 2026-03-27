"use client";

import { useAuth } from "@/lib/hooks/useAuth";

export default function SettingsPage() {
  const { user } = useAuth();

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl mb-2">Settings</h1>
      <p className="text-[var(--foreground-muted)] mb-8">
        Manage your profile and preferences
      </p>

      <div className="glass-card p-6 mb-4">
        <h2 className="text-lg mb-4 font-sans">Profile</h2>
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between py-2 border-b border-[var(--glass-border)]">
            <span className="text-sm text-[var(--foreground-muted)]">Name</span>
            <span className="text-sm">{user?.displayName || "Not set"}</span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-[var(--glass-border)]">
            <span className="text-sm text-[var(--foreground-muted)]">Email</span>
            <span className="text-sm">{user?.email}</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-[var(--foreground-muted)]">Auth Provider</span>
            <span className="text-sm capitalize">
              {user?.providerData[0]?.providerId?.replace(".com", "") || "email"}
            </span>
          </div>
        </div>
      </div>

      <div className="glass-card p-6">
        <h2 className="text-lg mb-4 font-sans">Preferences</h2>
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between py-2 border-b border-[var(--glass-border)]">
            <span className="text-sm text-[var(--foreground-muted)]">Unit System</span>
            <span className="text-sm">Imperial</span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-[var(--glass-border)]">
            <span className="text-sm text-[var(--foreground-muted)]">Lab Units</span>
            <span className="text-sm">Conventional</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-[var(--foreground-muted)]">Timezone</span>
            <span className="text-sm">
              {Intl.DateTimeFormat().resolvedOptions().timeZone}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
