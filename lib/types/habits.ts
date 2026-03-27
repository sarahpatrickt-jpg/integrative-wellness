import type { Timestamp } from "firebase/firestore";

// ─── Habit Log (One Document Per Day) ─────────────────────────────────────────

export interface HabitLog {
  id: string;
  userId: string;
  date: string; // "YYYY-MM-DD"
  morning: HabitEntry[];
  evening: HabitEntry[];
  updatedAt: Timestamp;
}

// ─── Individual Habit Entry ───────────────────────────────────────────────────

export type HabitCategory =
  | "hydration"
  | "nervous_system"
  | "circadian"
  | "detox"
  | "sleep_prep";

export type RoutineType = "morning" | "evening";

export interface HabitEntry {
  habitId: string;
  name: string; // e.g., "Morning Hydration (32oz)"
  category: HabitCategory;
  routine: RoutineType;
  completed: boolean;
  completedAt: Timestamp | null;
  notes: string | null;
}

// ─── Default Habit Definitions ("Soak & Scrub") ──────────────────────────────

export interface HabitDefinition {
  id: string;
  name: string;
  description: string;
  category: HabitCategory;
  routine: RoutineType;
  defaultEnabled: boolean;
}

export const DEFAULT_MORNING_HABITS: HabitDefinition[] = [
  {
    id: "morning_hydration",
    name: "Morning Hydration (32oz)",
    description:
      "Drink 32oz of filtered water with minerals within 30 minutes of waking",
    category: "hydration",
    routine: "morning",
    defaultEnabled: true,
  },
  {
    id: "morning_light",
    name: "Morning Sunlight (10 min)",
    description:
      "Get direct sunlight exposure within 1 hour of waking for circadian reset",
    category: "circadian",
    routine: "morning",
    defaultEnabled: true,
  },
  {
    id: "morning_nervous_system",
    name: "Nervous System Regulation",
    description:
      "Breathwork, cold exposure, or grounding exercise to activate parasympathetic tone",
    category: "nervous_system",
    routine: "morning",
    defaultEnabled: true,
  },
];

export const DEFAULT_EVENING_HABITS: HabitDefinition[] = [
  {
    id: "evening_light_block",
    name: "Blue Light Blocking",
    description:
      "Reduce artificial light exposure 2 hours before bed, use blue-blocking glasses",
    category: "circadian",
    routine: "evening",
    defaultEnabled: true,
  },
  {
    id: "evening_detox",
    name: "Evening Detox Support",
    description: "Epsom salt bath, dry brushing, or sauna session",
    category: "detox",
    routine: "evening",
    defaultEnabled: true,
  },
  {
    id: "evening_nervous_system",
    name: "Sleep Prep — Nervous System Down-Regulation",
    description:
      "Gentle stretching, meditation, or journaling to shift into parasympathetic state",
    category: "sleep_prep",
    routine: "evening",
    defaultEnabled: true,
  },
];
