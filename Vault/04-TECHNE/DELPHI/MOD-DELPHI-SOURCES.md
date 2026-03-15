# MOD_DELPHI_SOURCES
### Route: `01-VIDZUR-EDU/src/agents/delphi.ts` + `01-VIDZUR-EDU/theory/CITATIONS.md`
### Status: IMPLEMENTED in V3 → V4 ✅

---

## What This Note Is

This is the routing record for the DELPHI source chain modification. The actual implementation lives in `01-VIDZUR-EDU/src/agents/delphi.ts`. This note documents the decision log and pathway.

---

## Source Chain — Final Routing

| Tier | Source | Status | Path |
|---|---|---|---|
| **T1** | Wikidata SPARQL (`query.wikidata.org/sparql`) | ✅ Active | `delphi.ts → queryWikidata()` |
| **T2** | arXiv API (`export.arxiv.org/api/query`) | ✅ Active | `delphi.ts → queryArxiv()` |
| **T3** | OpenLibrary (`openlibrary.org/search.json`) | ✅ Active | `delphi.ts → queryOpenLibrary()` |
| **T4** | Model knowledge (Ollama/Anthropic) | ✅ Active | `delphi.ts → queryModelKnowledge()` |
| **T5** | Community elder knowledge | 🔲 Manual | Node operator via mesh — never AI-validated |
| ~~Khan Academy~~ | ~~Public REST API~~ | ❌ DEPRECATED | API removed July 2020. See `01-VIDZUR-EDU/mods/MOD_KHAN_SYSTEM.md` |

## Decision Notes

- **Wikidata chosen as T1** because it is CC0 (public domain), multilingual by design, 17B+ triples, and has a public GET SPARQL endpoint requiring no authentication — perfect for convivial architecture
- **arXiv as T2** for STEM claims specifically — keyword-gated so it only fires on science-relevant assertions
- **OpenLibrary as T3** for humanities/historical — keyword-gated for books/authors/historical events
- **Khan Academy deprecated** — Internal GraphQL endpoint (`khanacademy.org/api/internal/graphql/*`) exists but is undocumented, no auth required for server-side but may break without notice. **Not used in DELPHI**
- **CK-12 API** (`api.ck12.org/api/v1/`) noted as viable replacement for educational concept lookup
- **T5 community elder knowledge** is explicitly not automated — it routes to human node operators and is governed by the Tier 5 protocol in `01-VIDZUR-EDU/theory/WORLD-CULTURE.md`

## Cross-References
- `01-VIDZUR-EDU/src/agents/delphi.ts` — implementation
- `01-VIDZUR-EDU/theory/CITATIONS.md` — Wikidata SPARQL, arXiv, OpenLibrary documented
- `01-VIDZUR-EDU/mods/MOD_KHAN_SYSTEM.md` — Khan deprecation record
- `01-VIDZUR-EDU/theory/WORLD-CULTURE.md` — Tier 5 community elder protocol
