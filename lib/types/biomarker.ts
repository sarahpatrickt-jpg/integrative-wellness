import type { Timestamp } from "firebase/firestore";

// ─── Biomarker Data (Extracted Lab Results) ────────────────────────────────────

export interface BiomarkerData {
  id: string;
  userId: string;
  uploadId: string;
  collectedAt: Timestamp; // Date blood was drawn
  ingestedAt: Timestamp; // Date processed by system
  source: "lab_upload" | "manual_entry";
  labName: string | null;
  markers: BiomarkerEntry[];
  rawImageRef: string | null; // Cloud Storage path — NEVER Firestore
}

/**
 * Individual biomarker reading.
 *
 * CRITICAL: `value` is `number | null`.
 * - null = marker was not found or not readable in the document.
 * - NEVER use 0 for missing values. Zero is a valid lab result (rare, but valid).
 */
export interface BiomarkerEntry {
  name: string; // e.g., "Vitamin D, 25-Hydroxy"
  standardizedName: string; // Internal key, e.g., "vitamin_d_25oh"
  value: number | null; // null = not detected — NEVER 0 for missing
  unit: string; // e.g., "ng/mL"
  referenceRangeLow: number | null;
  referenceRangeHigh: number | null;
  flag: BiomarkerFlag;
  category: BiomarkerCategory;
}

export type BiomarkerFlag =
  | "normal"
  | "low"
  | "high"
  | "critical_low"
  | "critical_high"
  | null;

export type BiomarkerCategory =
  | "metabolic"
  | "thyroid"
  | "lipid"
  | "vitamin"
  | "mineral"
  | "hormone"
  | "inflammatory"
  | "liver"
  | "kidney"
  | "hematology"
  | "immune";

// ─── Biomarker Upload (Processing Status Tracker) ─────────────────────────────

export interface BiomarkerUpload {
  id: string;
  userId: string;
  status: "pending" | "processing" | "complete" | "failed";
  imageStoragePath: string; // Cloud Storage path
  createdAt: Timestamp;
  completedAt: Timestamp | null;
  errorMessage: string | null;
  extractedBiomarkerId: string | null; // Links to BiomarkerData.id on success
}

// ─── AI Extraction Response Schema ────────────────────────────────────────────
// This matches the strict JSON schema enforced on the Claude extraction service.

export interface BiomarkerExtractionResponse {
  metadata: {
    extraction_status: "success" | "partial_success" | "unreadable";
    document_type: "blood_panel" | "genetic_report" | "unknown";
  };
  blood_markers: Record<string, number | null>;
  genetic_snps: Record<
    string,
    "wild_type" | "heterozygous" | "homozygous" | null
  >;
  critical_flags: string[];
}
