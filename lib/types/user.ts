import type { Timestamp } from "firebase/firestore";

// ─── User Profile ──────────────────────────────────────────────────────────────

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  geneticProfile: GeneticProfile | null;
  connectedWearables: WearableConnection[];
  preferences: UserPreferences;
}

// ─── Genetic Profile ───────────────────────────────────────────────────────────

export interface GeneticProfile {
  uploadedAt: Timestamp;
  source: "23andme" | "ancestry" | "other";
  snps: SNPEntry[];
  riskFactors: GeneticRiskFactor[];
}

export interface SNPEntry {
  rsid: string; // e.g., "rs1801133"
  gene: string; // e.g., "MTHFR"
  variant: string; // e.g., "C677T"
  genotype: string; // e.g., "CT" (heterozygous)
  clinicalStatus: "wild_type" | "heterozygous" | "homozygous" | null;
  clinicalRelevance: string | null;
}

export type GeneticRiskCategory =
  | "methylation"
  | "detox"
  | "inflammation"
  | "cardiovascular"
  | "nutrient_metabolism";

export interface GeneticRiskFactor {
  category: GeneticRiskCategory;
  gene: string;
  description: string;
  dietaryImplications: string[];
  supplementConsiderations: string[];
}

// ─── Wearable Connections ──────────────────────────────────────────────────────

export type WearableProvider =
  | "apple_health"
  | "oura"
  | "whoop"
  | "garmin"
  | "fitbit";

export interface WearableConnection {
  provider: WearableProvider;
  connectedAt: Timestamp;
  lastSyncAt: Timestamp | null;
  status: "active" | "disconnected" | "error";
}

// ─── User Preferences ─────────────────────────────────────────────────────────

export interface UserPreferences {
  timezone: string;
  unitSystem: "imperial" | "metric";
  labUnitPreference: "conventional" | "si";
  morningRoutineTime: string; // "HH:MM"
  eveningRoutineTime: string; // "HH:MM"
}
