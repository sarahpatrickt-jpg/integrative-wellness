import { z } from "zod";

/**
 * Zod schema for validating Claude's food analysis response.
 */

const nullableNumber = z.number().nullable();

export const FoodResponseSchema = z.object({
  description: z.string(),
  servingSize: z.string(),

  macros: z.object({
    calories: nullableNumber,
    protein: nullableNumber,
    carbs: nullableNumber,
    fat: nullableNumber,
    fiber: nullableNumber,
    sugar: nullableNumber,
    sodium: nullableNumber,
  }),

  micronutrients: z.array(
    z.object({
      name: z.string(),
      amount: nullableNumber,
      unit: z.string(),
      percentDV: nullableNumber,
    })
  ),

  geneticInsights: z.array(
    z.object({
      gene: z.string(),
      variant: z.string(),
      relevance: z.string(),
      sentiment: z.enum(["positive", "caution", "neutral"]),
    })
  ),

  confidence: z.enum(["high", "medium", "low"]),
});

export type FoodResponse = z.infer<typeof FoodResponseSchema>;

/**
 * Parse and validate Claude's food analysis response.
 * Throws ZodError if the response doesn't match the schema.
 */
export function parseFoodResponse(rawJson: string): FoodResponse {
  const parsed = JSON.parse(rawJson);
  return FoodResponseSchema.parse(parsed);
}
