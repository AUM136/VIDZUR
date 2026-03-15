# LEARNER DATA MODEL
### Schema for tracking learner progress in ALETHEIA
_Owner: 04-TECHNE · Data lives in: 07-ARCHAION/PROFILES · Updated: 2026-03-11_

---

## Purpose

ALETHEIA's mission is to teach. Teaching requires knowing:
1. What the learner already understands
2. What they don't understand yet
3. What to present next
4. How they're progressing over time

This document defines the data schema that makes this possible.

---

## Design Principles

- **Offline-first.** All data is stored locally. No cloud sync for learner data.
- **File-based.** Data is stored as JSON files in `07-ARCHAION/PROFILES/`. No database required for MVP.
- **Privacy by default.** Learner data never enters the public repo or BIFROST sync.
- **ConceptID-native.** Progress is tracked per ConceptID, not per lesson or per session.

---

## Core Schema

### LearnerProfile

```typescript
interface LearnerProfile {
  id: string;                    // Unique ID — generate with crypto.randomUUID()
  displayName: string;           // Human-readable name (e.g. "RUNA")
  createdAt: string;             // ISO 8601 — "2026-03-11T14:30:00Z"
  lastActiveAt: string;          // ISO 8601
  settings: LearnerSettings;
  masteredConcepts: ConceptRecord[];
  activeQueue: string[];         // ConceptIDs queued for next session
  sessionHistory: SessionSummary[];
}
```

### LearnerSettings

```typescript
interface LearnerSettings {
  preferredDomain: string | null;    // e.g. "physics" — null means all domains
  questionDepth: "surface" | "deep"; // How challenging Socratic questions should be
  sessionLengthMinutes: number;      // Target session length (default: 20)
  language: string;                  // "en" — future: "es", "fr", etc.
}
```

### ConceptRecord

Tracks mastery state for a single ConceptID.

```typescript
interface ConceptRecord {
  conceptId: string;              // e.g. "physics.mechanics.newtons_first_law"
  status: MasteryStatus;
  firstEncounteredAt: string;     // ISO 8601
  lastReviewedAt: string;         // ISO 8601
  exposureCount: number;          // How many times presented
  successCount: number;           // How many times answered correctly
  notes: string;                  // ALETHEIA's notes on this learner's understanding
}

type MasteryStatus =
  | "unseen"        // Never presented
  | "introduced"    // Presented, not yet tested
  | "struggling"    // Tested, consistently wrong
  | "developing"    // Mixed success
  | "mastered"      // Consistently correct
  | "review_due";   // Mastered but hasn't been reviewed in > 7 days (spaced repetition)
```

### SessionSummary

Lightweight record of each learning session.

```typescript
interface SessionSummary {
  sessionId: string;              // UUID
  startedAt: string;              // ISO 8601
  endedAt: string;                // ISO 8601
  durationMinutes: number;
  conceptsCovered: string[];      // ConceptIDs touched this session
  questionsAsked: number;
  correctResponses: number;
  modelUsed: string;              // e.g. "phi3:mini" — for future model comparison
}
```

---

## File Storage Layout

```
07-ARCHAION/
  PROFILES/
    PROFILE-INDEX.json          ← list of all learner IDs and display names
    RUNA/
      RUNA-PROFILE.json         ← full LearnerProfile for RUNA
      RUNA-SESSIONS/
        2026-03-11-SESSION.json ← session detail (optional, verbose logging)
    JB/
      JB-PROFILE.json
```

**PROFILE-INDEX.json:**
```json
{
  "learners": [
    { "id": "uuid-runa", "displayName": "RUNA", "lastActiveAt": "2026-03-11" },
    { "id": "uuid-jb",   "displayName": "JB",   "lastActiveAt": "2026-03-08" }
  ]
}
```

---

## Spaced Repetition Logic

Concepts transition through mastery states based on these rules:

| Transition | Trigger |
|---|---|
| unseen → introduced | Concept is presented for the first time |
| introduced → struggling | 2+ incorrect responses |
| struggling → developing | 1 correct response after struggling |
| developing → mastered | 3 consecutive correct responses |
| mastered → review_due | 7 days since last review |
| review_due → mastered | 1 correct response on review |
| any → struggling | 2 consecutive wrong after mastery (regression) |

These are MVP rules. Refine after observing real learner data.

---

## Privacy Considerations

- Learner profiles contain real names and learning histories
- Store only in `07-ARCHAION/PROFILES/` — this folder is in `.gitignore`
- Never log learner data to `05-PANTHEON` session archives
- If ALETHEIA goes multi-user, review data handling before adding accounts
- For open-source release: provide `PROFILE-EXAMPLE.json` with fake data only

---

## What This Enables

With this schema in place, ALETHEIA can:
- Know what to teach next (check `activeQueue` and `review_due` concepts)
- Know what a learner already understands (check `mastered` concepts)
- Adapt question difficulty (check `successCount/exposureCount` ratio)
- Generate progress reports (read `sessionHistory`)
- Support spaced repetition (check `lastReviewedAt` against today)

Without this schema, ALETHEIA is a stateless chatbot. With it, it's an education platform.

---

## Implementation Priority

Build this **before** adding new agents or features.  
The learner data model is the backbone of everything ALETHEIA is supposed to do.

Next step: implement a `ProfileService` module in `04-TECHNE/ALETHEIA-AGENTS/` that reads and writes this schema.

---

_Schema version: 0.1 · Review before adding multi-user support_
