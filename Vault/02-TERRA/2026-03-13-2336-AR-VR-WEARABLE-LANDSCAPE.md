---

tags:

  - VIDZUR

  - TERRA

  - INFRASTRUCTURE

  - HARDWAREa

  - REFERENCE

  - ACTIVE

type: REFERENCE

domain: 02-TERRA

date: 2026-03-13

time: 23:36

---

  

# 2026-03-13-2336-AR-VR-WEARABLE-LANDSCAPE

**agent:** SOCRATES

**domain:** 02-TERRA

**date:** 2026-03-13 23:36

  

---

  

## WHY THIS MATTERS FOR VIDZUR

[[ALETHEIA]] wearable deployment target = AR glasses + local AI + Meshtastic mesh.

Student or instructor wears glasses — [[TERRA]] knowledge base answers questions in field of view.

[[SOCRATES]] Socratic prompts appear as overlay while hands stay free.

Mesh connection via [[ASGARD]] / [[YGGDRASIL]] nodes keeps system offline-sovereign.

This is the convergence point of every VIDZUR sub-track.

  

---

  

## THE SPECTRUM — THREE TIERS

  

### Tier 1 — Full VR (replaces vision entirely)

User sees only virtual environment — real world blocked out completely.

Good for: gaming, VR workspace, training simulations, Diablo 2 modding environment.

Not good for: wearing while doing real work or teaching.

Open source path: Relativty / HadesVR — see [[03-FOUNDRY/2026-03-13-2336-RELATIVTY-HADESVR-BUILD]].

  

### Tier 2 — AR Smart Glasses (overlay on real world)

User sees through lenses AND sees digital overlays simultaneously.

This is the VIDZUR wearable target tier.

Open source options exist with prescription lens support — see below.

  

### Tier 3 — Camera Glasses (no display, just capture)

No AR overlay — AI assistant via earpiece only.

Example: Meta Ray-Ban, Oakley Meta HSTN.

Good for recording and audio AI. Not sufficient for VIDZUR use case.

  

---

  

## APPLE VISION PRO — WHY NOT

  

$3,500. Runs visionOS — fully walled garden. Every app through Apple's store.

No prescription lens support without third-party inserts.

No offline-sovereign operation. No community control of the stack.

Fails VIDZUR convivial technology filter completely — you own the hardware, rent the experience.

Genuinely impressive engineering. Wrong philosophy. Pass.

  

---

  

## AR GLASSES — OPEN SOURCE OPTIONS

  

### Brilliant Labs Frame

Primary VIDZUR wearable target — already in [[08-LOGOS/_ARCHITECTURE-REGISTRY]].

Open source hardware and software. Python SDK.

MicroOLED display — good contrast, color, sharpness for overlay text.

Under 40 grams. Prescription lenses supported via third-party optical shop.

Circuit board in bridge. Batteries in temple tips (polished steel caps).

Status: sold out periodically — limited release model.

GitHub: https://github.com/brilliantlabsAR

Docs: https://docs.brilliant.xyz

  

### Brilliant Labs Halo — RECOMMENDED PURCHASE TARGET

Newer model — upgraded Frame with redesigned optics and electrical system.

$299 USD. Shipping Q1 2026 globally.

Built-in bone conduction speakers — open-ear, behind ears.

Prescription lens support: clear, single vision, Transitions, blue light, sunglass via SmartBuyGlasses.

Display diopter adjustment built in: +2 to -6 — covers most prescriptions without additional lenses.

Astigmatism supported via SmartBuyGlasses partner after purchase.

AI agent: Noa — conversational, long-term memory, can be replaced with local model.

Vibe Mode: voice command generates custom apps in seconds — no app store needed.

Open source: hardware files + Flutter SDK for iOS/Android.

Developer platform — not yet consumer-ready but functional.

Purchase: https://brilliant.xyz/products/halo

Discord community: https://discord.gg/brilliantlabs

  

### Mentra Live

Open source competitor to Brilliant Labs.

$299. Miniapp store — open ecosystem.

Prescription lenses added at any optical shop after purchase.

Features: live stream, AI note-taking, real-time captions, translation.

Less mature ecosystem than Brilliant Labs. Worth watching.

Purchase: https://mentraglass.com

  

### Mentra Open Source Smart Glasses (community build)

Full DIY open source glasses with display, microphones, wireless, prescription lenses.

MIT licensed — all mechanical, electrical, software files available.

Community: Team Open Smart Glasses + H20 Smart Glasses Community.

GitHub: https://github.com/Mentra-Community/OpenSourceSmartGlasses

Good reference architecture for custom VIDZUR wearable build.

  

---

  

## PRESCRIPTION LENS SOLUTIONS

  

### For Halo

Built-in diopter adjustment +2 to -6. Covers most prescriptions.

Astigmatism and other corrections via SmartBuyGlasses partner program.

Link provided by Brilliant Labs after purchase — lenses inserted by user.

https://www.smartbuyglasses.com

  

### For DIY VR (Relativty / HadesVR)

VirtuClear makes custom prescription inserts for VR headsets.

Submit prescription → inserts made to spec → clip inside headset in front of displays.

~$60-80. Works with any headset including DIY builds.

Design your printable shell with clearance space for inserts.

https://www.virtuclear.com

  

### For Frame (older Brilliant Labs)

Third-party optical shop — take the frame in like regular glasses.

Standard optical process. Any optometrist can fit lenses.

  

---

  

## VIDZUR WEARABLE STACK — TARGET ARCHITECTURE

  

```

Brilliant Labs Halo (AR overlay + camera + mic + bone conduction)

  ↓ Bluetooth

Loki (Raspberry Pi 5 in pocket / bag)

  ↓ local inference

NAMZU-CORE (qwen2.5:7b-instruct or migration target 7B Q4)

  ↓ queries

TERRA offline knowledge base (~3.5GB)

  ↓ overlay output

Halo display — text appears in field of vision

  ↓ mesh connection

Meshtastic (Asgard at Keystone / Yggdrasil at Ace's Range)

```

  

No cloud. No phone required. No internet required.

Complete offline-sovereign wearable intelligence system.

Hands free. Location agnostic. Works at Ace's Range, field deployment, anywhere.

  

---

  

## LATENCY CONSIDERATION

Local inference on Loki (Pi 5) with 7B Q4 model: ~4-8 seconds per query.

Within VIDZUR 8-second latency ceiling for single-turn responses.

For wearable use: design interactions as short queries not long conversations.

Speech-to-text input via Halo microphone → short query → overlay response.

  

---

  

## MARKET CONTEXT (why this matters NOW)

Consumer AR glasses market consolidating rapidly in 2026.

Open source window is open but closing — Apple, Meta, Snap all entering.

Building VIDZUR wearable stack now = own the architecture before it gets locked.

Brilliant Labs philosophy directly mirrors VIDZUR: open source, offline capable, community sovereign.

  

---

  

## REFERENCE LINKS

Brilliant Labs Halo: https://brilliant.xyz/products/halo

Brilliant Labs Frame docs: https://docs.brilliant.xyz

Brilliant Labs GitHub: https://github.com/brilliantlabsAR

Mentra Live: https://mentraglass.com

Mentra OSS glasses: https://github.com/Mentra-Community/OpenSourceSmartGlasses

VirtuClear prescription inserts: https://www.virtuclear.com

SmartBuyGlasses (Halo prescription partner): https://www.smartbuyglasses.com

HadesVR (full VR open source): https://github.com/HadesVR/HadesVR

Relativty (starter VR): https://github.com/relativty/Relativty

[[03-FOUNDRY/2026-03-13-2336-RELATIVTY-HADESVR-BUILD]]

[[08-LOGOS/_ARCHITECTURE-REGISTRY]]

[[03-FOUNDRY/LOKI]]

[[ALETHEIA]]

[[TERRA]]