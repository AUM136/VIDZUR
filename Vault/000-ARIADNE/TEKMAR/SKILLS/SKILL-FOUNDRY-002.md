# SKILL-FOUNDRY-002

**Name:** Mesh Network Configuration

**Domain:** FOUNDRY

**Priority:** MEDIUM

**Status:** ACTIVE

**Version:** 1.0

**Date:** 2026-03-09

**Needed For:** Set up Meshtastic nodes, configure YGGDRASIL protocol

  

---

  

## Description

YGGDRASIL is VIDZUR's offline mesh network — the fallback communication layer when BIFROST (internet/Google Drive) is unavailable. This skill governs the physical setup, naming, and configuration of Meshtastic LoRa nodes across the network.

  

## Dependencies

- SKILL-FOUNDRY-001 (Hardware specification and thermal monitoring)

- Meshtastic firmware (latest stable)

- Meshtastic app (Android/iOS/Desktop)

- LoRa hardware: RAK4631, T-Beam, or equivalent

  

## Input

- Node count and deployment locations

- Network name (default: YGGDRASIL)

- Primary channel encryption key

- Node role assignments (ROUTER / CLIENT / ROUTER_CLIENT)

  

## Process

  

### Phase 1 — Firmware

1. Download latest Meshtastic firmware for your hardware variant

2. Flash each device via USB using Meshtastic flasher tool

3. Verify boot — device should show OLED startup screen

  

### Phase 2 — Node Naming (Norse Realm Schema)

Assign each node a realm name:

| Node Role | Name | Location |

|---|---|---|

| Primary hub (ATHELSTAN) | ASGARD | Fixed, high position |

| Secondary hub (PRAUS) | MIDGARD | Fixed, ground level |

| Field/portable | BIFROST | Mobile, bridge node |

| Remote fixed | JOTUNHEIM | Outlying fixed position |

| Underground/basement | NIFLHEIM | Low/underground |

  

### Phase 3 — Channel Configuration

1. Open Meshtastic app → connect to node via USB or Bluetooth

2. Set network name: `YGGDRASIL`

3. Set region: `US` (or your local region)

4. Set modem preset: `LONG_FAST` for general use / `LONG_SLOW` for maximum range

5. Generate and save encryption key — store in VIDZUR vault under `05-HARDWARE/YGGDRASIL-KEY.md` (encrypted)

6. Apply same key to ALL nodes

  

### Phase 4 — Role Assignment

- ASGARD (ATHELSTAN): role = `ROUTER` — always on, relays all traffic

- MIDGARD (PRAUS): role = `ROUTER_CLIENT` — relays and receives

- BIFROST (portable): role = `CLIENT` — sends/receives, minimal relay

  

### Phase 5 — Verification

1. Place two nodes within range (start at 100m)

2. Send test message from one to other

3. Check mesh map in app — all nodes should appear

4. Test relay: place BIFROST between ASGARD and an out-of-range node

  

## Output

- Configured YGGDRASIL network with named nodes

- Encryption key stored in vault

- Mesh map screenshot for vault documentation

- Node registry entry for `05-HARDWARE/`

  

## Never Does

- Stores encryption key in plaintext outside vault

- Assigns duplicate node names

- Uses PUBLIC channel (no encryption) for VIDZUR traffic

  

---