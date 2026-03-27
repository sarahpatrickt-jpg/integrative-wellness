import type { AccuracyOverride } from "@/lib/types/food";
import type { MacroBreakdown } from "@/lib/types/food";

/**
 * Hardcoded nutritional accuracy overrides for common staple foods.
 *
 * These corrections prevent dangerous calculation errors from AI hallucination.
 * Values sourced from USDA FoodData Central.
 *
 * When Claude returns macro values for a matched food, the override value
 * REPLACES Claude's estimate for that specific field.
 */

export const ACCURACY_OVERRIDES: AccuracyOverride[] = [
  // ── Grains & Rice ─────────────────────────────────────────────────────────
  {
    foodPattern: /white rice|jasmine rice|basmati rice/i,
    field: "carbs",
    valuePerServing: 45,
    servingDescription: "per cup cooked",
    source: "USDA FoodData Central #169756",
  },
  {
    foodPattern: /brown rice/i,
    field: "carbs",
    valuePerServing: 52,
    servingDescription: "per cup cooked",
    source: "USDA FoodData Central #169702",
  },
  {
    foodPattern: /\boats?\b|oatmeal/i,
    field: "carbs",
    valuePerServing: 27,
    servingDescription: "per cup cooked",
    source: "USDA FoodData Central #173904",
  },
  {
    foodPattern: /quinoa/i,
    field: "carbs",
    valuePerServing: 39,
    servingDescription: "per cup cooked",
    source: "USDA FoodData Central #168917",
  },

  // ── Proteins ──────────────────────────────────────────────────────────────
  {
    foodPattern: /chicken breast/i,
    field: "protein",
    valuePerServing: 31,
    servingDescription: "per 4 oz (113g) cooked",
    source: "USDA FoodData Central #171077",
  },
  {
    foodPattern: /chicken thigh/i,
    field: "protein",
    valuePerServing: 26,
    servingDescription: "per 4 oz (113g) cooked",
    source: "USDA FoodData Central #171119",
  },
  {
    foodPattern: /salmon/i,
    field: "protein",
    valuePerServing: 25,
    servingDescription: "per 4 oz (113g) cooked",
    source: "USDA FoodData Central #175168",
  },
  {
    foodPattern: /\beggs?\b/i,
    field: "protein",
    valuePerServing: 6,
    servingDescription: "per large egg",
    source: "USDA FoodData Central #171287",
  },
  {
    foodPattern: /ground beef|beef.*ground/i,
    field: "protein",
    valuePerServing: 22,
    servingDescription: "per 4 oz (113g) cooked, 85% lean",
    source: "USDA FoodData Central #174032",
  },

  // ── Common Items ──────────────────────────────────────────────────────────
  {
    foodPattern: /banana/i,
    field: "carbs",
    valuePerServing: 27,
    servingDescription: "per medium banana",
    source: "USDA FoodData Central #173944",
  },
  {
    foodPattern: /\bapple\b/i,
    field: "carbs",
    valuePerServing: 25,
    servingDescription: "per medium apple",
    source: "USDA FoodData Central #171688",
  },
  {
    foodPattern: /sweet potato/i,
    field: "carbs",
    valuePerServing: 27,
    servingDescription: "per medium sweet potato",
    source: "USDA FoodData Central #170108",
  },
  {
    foodPattern: /\bpotato\b(?!.*sweet)/i,
    field: "carbs",
    valuePerServing: 37,
    servingDescription: "per medium potato",
    source: "USDA FoodData Central #170032",
  },
  {
    foodPattern: /avocado/i,
    field: "fat",
    valuePerServing: 21,
    servingDescription: "per medium avocado",
    source: "USDA FoodData Central #171705",
  },
];

/**
 * Apply accuracy overrides to Claude's food analysis response.
 * Returns the corrected macros and whether any override was applied.
 */
export function applyAccuracyOverrides(
  description: string,
  macros: MacroBreakdown
): { correctedMacros: MacroBreakdown; overrideApplied: boolean } {
  let overrideApplied = false;
  const corrected = { ...macros };

  for (const override of ACCURACY_OVERRIDES) {
    if (override.foodPattern.test(description)) {
      const currentValue = corrected[override.field];
      if (currentValue !== null && currentValue !== undefined) {
        // Only override if Claude's value deviates significantly (>20%)
        const deviation = Math.abs(currentValue - override.valuePerServing);
        const threshold = override.valuePerServing * 0.2;

        if (deviation > threshold) {
          corrected[override.field] = override.valuePerServing;
          overrideApplied = true;
        }
      }
    }
  }

  return { correctedMacros: corrected, overrideApplied };
}
