import { z } from "zod";

/**
 * Zod schema for validating Claude's biomarker extraction response.
 * Enforces the zero-hallucination policy: all values must be number | null.
 */

const nullableNumber = z.number().nullable();
const snpStatus = z
  .enum(["wild_type", "heterozygous", "homozygous"])
  .nullable();

export const BiomarkerResponseSchema = z.object({
  metadata: z.object({
    extraction_status: z.enum(["success", "partial_success", "unreadable"]),
    document_type: z.enum(["blood_panel", "genetic_report", "unknown"]),
    lab_name: z.string().nullable(),
    collection_date: z.string().nullable(),
  }),

  blood_markers: z.object({
    vitamin_d_ng_ml: nullableNumber,
    vitamin_b12_pg_ml: nullableNumber,
    folate_ng_ml: nullableNumber,
    homocysteine_umol_l: nullableNumber,
    ferritin_ng_ml: nullableNumber,
    iron_ug_dl: nullableNumber,
    tibc_ug_dl: nullableNumber,
    tsh_miu_l: nullableNumber,
    free_t3_pg_ml: nullableNumber,
    free_t4_ng_dl: nullableNumber,
    glucose_fasting_mg_dl: nullableNumber,
    hba1c_percent: nullableNumber,
    insulin_fasting_uiu_ml: nullableNumber,
    total_cholesterol_mg_dl: nullableNumber,
    ldl_mg_dl: nullableNumber,
    hdl_mg_dl: nullableNumber,
    triglycerides_mg_dl: nullableNumber,
    crp_mg_l: nullableNumber,
    esr_mm_hr: nullableNumber,
    alt_u_l: nullableNumber,
    ast_u_l: nullableNumber,
    ggt_u_l: nullableNumber,
    creatinine_mg_dl: nullableNumber,
    bun_mg_dl: nullableNumber,
    egfr_ml_min: nullableNumber,
    wbc_k_ul: nullableNumber,
    rbc_m_ul: nullableNumber,
    hemoglobin_g_dl: nullableNumber,
    hematocrit_percent: nullableNumber,
    platelets_k_ul: nullableNumber,
    magnesium_mg_dl: nullableNumber,
    zinc_ug_dl: nullableNumber,
    potassium_meq_l: nullableNumber,
    sodium_meq_l: nullableNumber,
    calcium_mg_dl: nullableNumber,
    cortisol_am_ug_dl: nullableNumber,
    dhea_s_ug_dl: nullableNumber,
    testosterone_total_ng_dl: nullableNumber,
    estradiol_pg_ml: nullableNumber,
    progesterone_ng_ml: nullableNumber,
  }),

  reference_ranges: z
    .record(
      z.string(),
      z.object({
        low: nullableNumber,
        high: nullableNumber,
      })
    )
    .optional(),

  genetic_snps: z.object({
    mthfr_c677t: snpStatus,
    mthfr_a1298c: snpStatus,
    comt_v158m: snpStatus,
    vdr_taq: snpStatus,
    mtr_a2756g: snpStatus,
    mtrr_a66g: snpStatus,
  }),

  critical_flags: z.array(z.string()),

  additional_markers: z
    .record(
      z.string(),
      z.object({
        value: nullableNumber,
        unit: z.string(),
        flag: z.enum(["normal", "low", "high"]).nullable(),
      })
    )
    .optional(),
});

export type BiomarkerResponse = z.infer<typeof BiomarkerResponseSchema>;

/**
 * Parse and validate Claude's biomarker extraction response.
 * Throws ZodError if the response doesn't match the schema.
 */
export function parseBiomarkerResponse(rawJson: string): BiomarkerResponse {
  const parsed = JSON.parse(rawJson);
  return BiomarkerResponseSchema.parse(parsed);
}
