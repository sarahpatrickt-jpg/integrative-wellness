import type { Timestamp } from "firebase/firestore";

// ─── Food Log (One Document Per Day) ──────────────────────────────────────────

export interface FoodLog {
  id: string;
  userId: string;
  date: string; // "YYYY-MM-DD" — document ID and date key
  entries: FoodEntry[];
  dailyTotals: MacroBreakdown;
  updatedAt: Timestamp;
}

// ─── Individual Food Entry ────────────────────────────────────────────────────

export interface FoodEntry {
  id: string;
  loggedAt: Timestamp;
  inputType: "text" | "image";
  rawInput: string; // Original user text or image description
  description: string; // Cleaned description from Claude
  servingSize: string; // e.g., "1 cup", "6 oz"
  macros: MacroBreakdown;
  micronutrients: MicronutrientEntry[];
  geneticInsights: GeneticFoodInsight[];
  overrideApplied: boolean; // True if accuracy override corrected Claude's output
  confidence: "high" | "medium" | "low";
}

// ─── Macronutrient Breakdown ──────────────────────────────────────────────────

export interface MacroBreakdown {
  calories: number | null;
  protein: number | null; // grams
  carbs: number | null; // grams
  fat: number | null; // grams
  fiber: number | null; // grams
  sugar: number | null; // grams
  sodium: number | null; // milligrams
}

// ─── Micronutrient Entry ──────────────────────────────────────────────────────

export interface MicronutrientEntry {
  name: string;
  amount: number | null;
  unit: string;
  percentDV: number | null;
}

// ─── Genetic Food Insights ────────────────────────────────────────────────────

export interface GeneticFoodInsight {
  gene: string;
  variant: string;
  relevance: string; // e.g., "MTHFR C677T: this food is high in natural folate"
  sentiment: "positive" | "caution" | "neutral";
}

// ─── Accuracy Override Definition ─────────────────────────────────────────────
// Hardcoded nutritional corrections to prevent AI hallucination on staple foods.

export interface AccuracyOverride {
  foodPattern: RegExp; // Pattern to match food description
  field: keyof MacroBreakdown;
  valuePerServing: number;
  servingDescription: string; // e.g., "per cup cooked"
  source: string; // e.g., "USDA FoodData Central"
}
