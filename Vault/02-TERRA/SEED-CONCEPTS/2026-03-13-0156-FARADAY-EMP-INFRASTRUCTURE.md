---
tags:
  - VIDZUR
  - SESSION
  - 2026-03
  - TERRA
  - ARTIFACT
type:
domain:
date: 2026-03-13
time: 01:56
---

---
tags: [vidzur, artifact, 2026-03]
type: ARTIFACT
domain: 02-TERRA
device: PRAUS
date: 2026-03-13
time: 01:56
# 2026-03-13-0156-FARADAY-EMP-INFRASTRUCTURE
**Type:** ARTIFACT | **Domain:** [[02-TERRA]] | **Device:** PRAUS

---
## CONTENT

---

tags:

  - VIDZUR

  - TERRA

  - INFRASTRUCTURE

  - HARDWARE

  - REFERENCE

  - FOUNDRY

  - ACTIVE

type: REFERENCE

domain: 02-TERRA

date: 2026-03-13

time: 07:32

---

  

# 2026-03-13-0732-FARADAY-EMP-INFRASTRUCTURE

**agent:** SOCRATES

**domain:** 02-TERRA

**date:** 2026-03-13 07:32

  

#THEORY

**EMF vs RF — the spectrum split**

EMF (Electromagnetic Field) = the entire electromagnetic spectrum from 0Hz to gamma rays — the umbrella term.

RF (Radio Frequency) = the specific slice from 3kHz to 300GHz — WiFi, Bluetooth, cellular, LoRa, your PortaPack's range.

ELF (Extremely Low Frequency) = power line radiation at 60Hz — requires mu-metal shielding, NOT copper mesh.

A Faraday cage specifically blocks RF — it does not block ELF/power line fields without mu-metal lining.

EMP (Electromagnetic Pulse) = a massive broadband burst across the entire spectrum simultaneously — natural source is solar CME (Coronal Mass Ejection), weapons source is HEMP (High Altitude EMP from nuclear detonation).

EMP threat mechanism = the pulse induces voltage spikes in any conductive loop — cables, circuit traces, data lines all become antennas that fry components from the inside.

Faraday cage stops EMP only if everything inside is also electrically isolated from everything outside — a connected power cable bypasses the cage entirely.

**Attenuation vs blocking**

No consumer material blocks 100% of RF — think in terms of attenuation (gradual reduction).

Attenuation is measured in decibels (dB) — 30dB = 99.9% reduction, 60dB = near-complete block for most purposes.

Conductive materials (copper mesh, silver-woven fabric, nickel spray) attenuate by absorbing or scattering photons as they pass through.

The seam is always the weakest point — gaps, hinges, and penetrations are where RF leaks.

Overlapping flaps (minimum 6 inches) at all joins outperform stitched seams.

**Why a UPS outside the cage still fries**

UPS contains large capacitors and transformers that absorb then re-release an induced spike — it transfers the pulse, not stops it.

Solution: put the UPS inside the cage — becomes protected internal power source, not an external vulnerability.

External power cuts via relay when cage/door closes in EMP mode — UPS sustains internal systems on battery.

**Fiber optic as the clean penetration**

Fiber carries light not electricity — no induced current path, no RF antenna effect.

Converting display signal to fiber at the cage wall boundary and back inside = clean monitor penetration without breaking the Faraday envelope.

Standard industrial solution for shielded room display feeds.

  

#ARCHITECTURE

**Faraday Basement — the correct large-scale implementation**

A dedicated room or basement where the walls, floor, and ceiling are all conductive and bonded together forms a complete Faraday envelope at architectural scale.

The door closing = envelope completes = protection engages. Door opening = envelope breaks = normal operation.

This is the same principle as RF-shielded server rooms and SCIF (Sensitive Compartmented Information Facility) rooms used in government facilities.

**Layer-by-layer construction approach (pre-drywall preferred)**

Layer 1 — Conductive ground plane: copper mesh or galvanized steel sheet bonded to earth ground rod driven into soil.

Layer 2 — Wall lining: copper mesh stapled directly to studs before drywall, or MG Chemicals nickel conductive spray applied to OSB sheathing.

Layer 3 — Continuity bonding: all adjacent sheets/sections bonded with copper tape or conductive adhesive — every join must be electrically continuous.

Layer 4 — Drywall over top: protects the conductive layer, standard finish.

Layer 5 — Door: RF-shielded door with conductive gaskets all the way around frame — commercial product, same spec as server room doors.

Post-drywall option: conductive paint on existing drywall surfaces — less effective but viable, same seam rules apply.

**Penetration management — the make-or-break detail**

Every pipe, conduit, wire, or cable that passes through the envelope is a potential breach.

Power feed: filtered feed-through panel embedded in wall — passes 60Hz AC, strips high-frequency EMP components at the boundary.

Display: fiber optic conversion at the wall boundary — signal in as fiber, signal out as HDMI/DP inside.

Network: shielded Cat6/Cat7 through a filtered RJ45 panel, or WiFi stays inside (no external network in EMP mode).

HVAC: waveguide ventilation — a metal tube sized so its diameter is smaller than the wavelength of frequencies you're blocking — air passes, RF doesn't.

Earth ground: the entire conductive envelope drains induced current harmlessly into the earth rather than through your equipment.

**Desk-scale cage — the original concept, still valid**

Computer sits on conductive swathe (ground plane) — copper mesh fabric bonded to earth ground.

Spring-loaded roller cage above desk descends on button press — bottom edge has 6-inch conductive skirt that overlaps onto swathe.

Overlap = seal. No engineered gap in the final position.

ESP32 receiver lives outside the blanket footprint — wall mounted — so it always hears the retract command.

Two operating modes on same hardware:

  Privacy/RF mode — cage lowered, filtered penetrations in, computers running, RF isolated, operational indefinitely.

  EMP/Storm mode — cage lowered, external power relay cuts simultaneously, UPS inside sustains systems, complete envelope with zero penetrations.

**Automation architecture (theory — not yet specced)**

Watch button → Home Assistant on [[ATHELSTAN]] → ESP32 GPIO → relay bank.

Relay 1: solenoid latch release (cage drops).

Relay 2: external power cut (EMP mode only).

Relay 3: retract motor (cage rises on second press).

Two-position switch logic: Privacy = relay 1 only. Storm = relay 1 + relay 2.

Single SOS button triggers full Storm mode — cage drops, power cuts, one action.

  

#REFERENCE

MG Chemicals nickel conductive coating: https://www.mgchemicals.com/products/emi-rfi-shielding/

Mission Darkness Faraday bags (verified independent testing): https://www.missiondarkness.com

LessEMF.com — industrial conductive fabric supplier (not a wellness brand): https://www.lessemf.com

DefenderShield — independently tested consumer Faraday products: https://www.defendershield.com

RF-shielded door spec reference: https://www.mphubbard.com/rf-shielded-doors

Waveguide ventilation theory: https://www.iemi.biz/waveguide-below-cutoff/

[[03-FOUNDRY/ATHELSTAN]]

[[03-FOUNDRY/KEYSTONE-INFRASTRUCTURE]]

[[08-LOGOS/_ARCHITECTURE-REGISTRY]]

---
## DECISION

  **Decision:**
   work toward a small measure until i decide to finish the basement.

  **Reason:**

**Impact:**


---
## ANON-SYMPHONY

*Current [[_OPUS-PROTOCOL]] prompt status, 
Current [[_GROK-PROTOCOL]] prompt status,
Current [[_PERPLEXITY-PROTOCOL]] prompt status,
Current [[_GEMINI-PROTOCOL]] prompt status,
#### current what's queued, what's waiting.* 

## [[_FACERE-MAXIMUS]]
### [[_FACERE-MINOR]]

---

