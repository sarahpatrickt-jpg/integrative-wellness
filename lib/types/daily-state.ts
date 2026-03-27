import type { Timestamp } from "firebase/firestore";

// ─── Daily State (Holistic Synthesis) ─────────────────────────────────────────

export interface DailyState {
  id: string;
  userId: string;
  date: string; // "YYYY-MM-DD"
  batteryDrain: BatteryDrain;
  forecast: Forecast;
  computedAt: Timestamp;
  inputSources: InputSource[];
}

// ─── Battery Drain ────────────────────────────────────────────────────────────

export interface BatteryDrain {
  overallLevel: number; // 0–100, where 100 = fully charged
  drainFactors: DrainFactor[];
}

export type DrainCategory =
  | "sleep"
  | "nutrition"
  | "stress"
  | "inflammation"
  | "hydration"
  | "activity"
  | "circadian";

export interface DrainFactor {
  category: DrainCategory;
  impact: number; // -30 to +20 — negative = drain, positive = charge
  label: string; // Human-readable: "Poor sleep (4.5 hrs)"
  dataSource: string; // "wearable:oura" | "habit_log" | "food_log" | "biomarker"
}

// ─── Tomorrow's Forecast ──────────────────────────────────────────────────────

export interface Forecast {
  tomorrowScore: number; // 0–100 projected
  recommendations: ForecastRecommendation[];
  reasoning: string; // One-sentence summary
}

export interface ForecastRecommendation {
  priority: 1 | 2 | 3;
  action: string; // e.g., "Get 30 min morning sunlight"
  category: DrainCategory;
  expectedImpact: string; // e.g., "+15 to battery"
}

// ─── Input Source Tracking ────────────────────────────────────────────────────

export type InputSourceType =
  | "sleep"
  | "food"
  | "habits"
  | "symptoms"
  | "wearable";

export interface InputSource {
  type: InputSourceType;
  available: boolean;
  lastUpdated: Timestamp | null;
}
