# SKILL-TERRA-002

**Name:** Provisioning Ceremony

**Domain:** TERRA

**Priority:** LOW

**Status:** ACTIVE

**Version:** 1.0

**Date:** 2026-03-09

**Needed For:** Guide community elder knowledge seeding process

  

---

  

## Description

When VIDZUR-TERRA is deployed in a community, local elders possess survival and ecological knowledge that must be formally integrated before the system goes live. The Provisioning Ceremony is the structured process for capturing, verifying, and seeding that knowledge into the local TERRA instance.

  

## Dependencies

- SKILL-DELPHI-002 (Source Chain Update — INTEGRATE_ELDER mode)

- SKILL-LOGOS-001 (ConceptID mapping — for cross-cultural concept bridging)

- VIDZUR-TERRA deployment instance (local, offline)

  

## Input

- Community context: region, climate zone, primary language(s), cultural tradition

- Elder participant(s): name/identifier, domain expertise, years of practice

- Facilitation mode: DIRECT (elder uses device) / MEDIATED (facilitator transcribes) / RECORDED (audio/video then transcribed)

  

## Process

1. **Pre-ceremony preparation** — load community context into TERRA instance. Set language to primary local language. Disable any knowledge domains not relevant to the community's ecology.

  

2. **Domain mapping session** — work with elder to identify which TERRA knowledge domains they hold expertise in:

   - Water (sources, purification, seasonal patterns)

   - Food (foraging, cultivation, preservation, seasonality)

   - Shelter (local materials, construction, climate adaptation)

   - Medicine (local plants, treatments, when to refer)

   - Navigation (landmarks, celestial, seasonal)

   - Hazards (local dangers, historical events, warning signs)

  

3. **Knowledge capture** — for each domain, ask elder to describe:

   - What does someone need to know to survive here?

   - What do outsiders always get wrong?

   - What knowledge is at risk of being lost?

  

4. **ConceptID assignment** — map captured knowledge to `survival.[subdomain].[concept]` IDs. Create new IDs where existing schema doesn't cover local knowledge.

  

5. **Conflict resolution** — where elder knowledge conflicts with TIER-1/2 sources, document both. Do NOT overwrite. Flag for DELPHI review.

  

6. **Verification round** — read back captured knowledge to elder. Confirm accuracy. Note any corrections.

  

7. **Seeding** — integrate verified knowledge into local TERRA instance via SKILL-DELPHI-002 INTEGRATE_ELDER process.

  

8. **Ceremony close** — produce a printed receipt for the elder: their name, domains contributed, date, and a statement that their knowledge is now part of the system.

  

## Output

- Elder knowledge profile (domains, ConceptIDs assigned, conflicts flagged)

- Updated TERRA instance with seeded knowledge

- Printed/displayable receipt for elder

- DELPHI integration queue (list of INTEGRATE_ELDER calls to make)

  

## Never Does

- Proceeds without elder consent

- Overwrites conflicting knowledge silently

- Treats oral knowledge as less valid than written sources

- Captures knowledge without attribution

  

---