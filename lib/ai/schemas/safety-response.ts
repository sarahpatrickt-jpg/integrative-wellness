import { z } from "zod";

/**
 * Zod schema for validating Claude's safety evaluation synthesis response.
 */

export const SafetyResponseSchema = z.object({
  additionalFlags: z.array(
    z.object({
      severity: z.enum(["info", "caution", "warning", "critical"]),
      category: z.enum([
        "biomarker",
        "symptom",
        "interaction",
        "genetic",
        "trend",
      ]),
      title: z.string(),
      description: z.string(),
      triggerData: z.array(
        z.object({
          source: z.enum([
            "biomarker",
            "symptom_log",
            "genetic_profile",
            "food_log",
            "wearable",
          ]),
          field: z.string(),
          value: z.union([z.string(), z.number(), z.null()]),
          context: z.string(),
        })
      ),
      recommendedAction: z.string(),
      protocol: z
        .object({
          name: z.string(),
          supplements: z.array(
            z.object({
              name: z.string(),
              dose: z.string(),
              frequency: z.string(),
              form: z.string(),
              withFood: z.boolean(),
              interactions: z.array(z.string()),
            })
          ),
          lifestyleChanges: z.array(z.string()),
          followUpLabs: z.array(z.string()),
          timeframeWeeks: z.number(),
          disclaimer: z.string(),
        })
        .nullable(),
    })
  ),
  synthesis: z.string(),
});

export type SafetyResponse = z.infer<typeof SafetyResponseSchema>;

/**
 * Parse and validate Claude's safety evaluation response.
 * Throws ZodError if the response doesn't match the schema.
 */
export function parseSafetyResponse(rawJson: string): SafetyResponse {
  const parsed = JSON.parse(rawJson);
  return SafetyResponseSchema.parse(parsed);
}
