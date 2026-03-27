@AGENTS.md

# Integrative Wellness: Genetic Intelligence

Personalized "Bio-Detective" health dashboard SaaS application. Cross-references DNA blueprints, blood work, symptoms, wearable data, and dietary intake to compute real-time epigenetic stress and biological momentum forecasts.

**Stack:** Next.js 16 App Router, TypeScript, Tailwind CSS v4, Firebase (Auth + Firestore + Cloud Storage), Claude API (Anthropic), Zod

---

## Key Architecture Decisions

### Multi-Tenant Security
- All user data lives under `users/{userId}/` subcollections in Firestore
- Firestore rules enforce `request.auth.uid == userId` on every collection
- Medical data (biomarkers, safety evaluations, daily states) is **server-write only** via Firebase Admin SDK
- User-generated input (food logs, habit logs, symptom logs) allows client writes

### AI Integration
- Claude API via `@anthropic-ai/sdk` — all calls go through Next.js API routes (never client-side)
- All AI responses validated with Zod schemas before persisting
- `lib/ai/accuracy-overrides.ts` contains hardcoded USDA nutritional corrections for staple foods
- **Zero hallucination policy**: AI must return `null` for missing values, NEVER `0`

### Image Processing
- Client-side Canvas API preprocessing: downscale to 600px max, JPEG compress at 0.85 quality
- Images stored in Firebase Cloud Storage (`users/{userId}/uploads/`), never in Firestore documents

---

## Key Files

- **`lib/types/`** — All TypeScript interfaces. `index.ts` re-exports everything.
- **`lib/firebase/client.ts`** — Client-side Firebase SDK init
- **`lib/firebase/admin.ts`** — Server-side Firebase Admin SDK (API routes only)
- **`lib/ai/claude-client.ts`** — Anthropic SDK wrapper (text + vision)
- **`lib/ai/prompts/`** — System prompts for biomarker extraction, food analysis, safety evaluation
- **`lib/ai/schemas/`** — Zod validation schemas for all AI responses
- **`lib/ai/accuracy-overrides.ts`** — Hardcoded nutritional corrections
- **`lib/image/preprocess.ts`** — Client-side image downscaling
- **`lib/engine/`** — Safety rules, state synthesis, biomarker scoring
- **`firestore.rules`** — Firestore security rules
- **`storage.rules`** — Cloud Storage security rules

---

## Design Language

- **Always dark theme** — deep greens (#0a0f0d) and blacks
- **Glassmorphism cards** — use `.glass-card` and `.glass-card-sm` CSS classes
- **Serif headings** — Playfair Display for h1/h2/h3
- **Sans body** — Geist Sans for body text
- **Accent colors** — clinical green (#3ecf8e), warm amber (#f0b35b)
- **Severity system** — info (blue), caution (amber), warning (orange), critical (red)

---

## Firestore Collections (all under users/{userId}/)

| Collection | Key | Write Access |
|---|---|---|
| biomarkerUploads/{uploadId} | Upload status tracking | Client create, server update |
| biomarkers/{biomarkerId} | Extracted lab results | Server only |
| foodLogs/{YYYY-MM-DD} | Daily food entries | Client |
| habitLogs/{YYYY-MM-DD} | Morning/evening habits | Client |
| dailyStates/{YYYY-MM-DD} | Computed battery/forecast | Server only |
| safetyEvaluations/{id} | Red flags and protocols | Server only |
| symptomLogs/{YYYY-MM-DD} | User-reported symptoms | Client |
| wearableSyncs/{syncId} | Wearable data snapshots | Server only |

---

## Next.js 16 Notes

- **params are Promises** — always `await params` in pages and API routes
- **Turbopack is default** — no `--turbopack` flag needed
- **React 19** — use `useActionState` (not `useFormState`)
