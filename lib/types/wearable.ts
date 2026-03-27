import type { Timestamp } from "firebase/firestore";
import type { WearableProvider } from "./user";

// ─── Wearable Sync ────────────────────────────────────────────────────────────

export interface WearableSync {
  id: string;
  userId: string;
  provider: WearableProvider;
  syncedAt: Timestamp;
  date: string; // "YYYY-MM-DD"
  sleep: SleepData | null;
  hrv: HRVData | null;
  activity: ActivityData | null;
}

// ─── Sleep Data ───────────────────────────────────────────────────────────────

export interface SleepData {
  totalDurationMinutes: number | null;
  remMinutes: number | null;
  deepMinutes: number | null;
  lightMinutes: number | null;
  awakeMinutes: number | null;
  efficiency: number | null; // 0–100 percentage
  bedtime: string | null; // ISO 8601
  wakeTime: string | null; // ISO 8601
  sleepScore: number | null; // Provider-specific composite score
}

// ─── HRV Data ─────────────────────────────────────────────────────────────────

export interface HRVData {
  averageMs: number | null; // Milliseconds
  restingMs: number | null;
  maxMs: number | null;
  minMs: number | null;
  readinessScore: number | null; // Provider-specific (e.g., Oura readiness)
}

// ─── Activity Data ────────────────────────────────────────────────────────────

export interface ActivityData {
  steps: number | null;
  activeMinutes: number | null;
  caloriesBurned: number | null;
  distanceMeters: number | null;
  averageHeartRate: number | null;
  restingHeartRate: number | null;
}
