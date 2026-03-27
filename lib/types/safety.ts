import type { Timestamp } from "firebase/firestore";

// ─── Safety Evaluation ────────────────────────────────────────────────────────

export interface SafetyEvaluation {
  id: string;
  userId: string;
  evaluatedAt: Timestamp;
  flags: RedFlag[];
  overallRisk: RiskLevel;
  dataWindowDays: number; // How many days of data were considered
}

export type RiskLevel = "none" | "low" | "moderate" | "high" | "critical";

// ─── Red Flag ─────────────────────────────────────────────────────────────────

export interface RedFlag {
  id: string;
  severity: SeverityLevel;
  category: RedFlagCategory;
  title: string; // e.g., "Critically Low Vitamin D + Fatigue"
  description: string;
  triggerData: TriggerDataPoint[];
  recommendedAction: string;
  disclaimerRequired: boolean; // Always true for medical flags
  protocol: ProtocolSuggestion | null;
}

export type SeverityLevel = "info" | "caution" | "warning" | "critical";

export type RedFlagCategory =
  | "biomarker"
  | "symptom"
  | "interaction"
  | "genetic"
  | "trend";

// ─── Trigger Data Point ───────────────────────────────────────────────────────

export type TriggerSource =
  | "biomarker"
  | "symptom_log"
  | "genetic_profile"
  | "food_log"
  | "wearable";

export interface TriggerDataPoint {
  source: TriggerSource;
  field: string;
  value: string | number | null;
  context: string; // e.g., "Vitamin D at 12 ng/mL (ref: 30-100)"
}

// ─── Protocol Suggestion ──────────────────────────────────────────────────────

export interface ProtocolSuggestion {
  name: string; // e.g., "Vitamin D Repletion Protocol"
  supplements: SupplementRecommendation[];
  lifestyleChanges: string[];
  followUpLabs: string[];
  timeframeWeeks: number;
  disclaimer: string; // Always: "Consult your healthcare provider..."
}

export interface SupplementRecommendation {
  name: string;
  dose: string;
  frequency: string;
  form: string; // e.g., "D3 + K2 (MK-7)"
  withFood: boolean;
  interactions: string[]; // Known interactions to check against user data
}
