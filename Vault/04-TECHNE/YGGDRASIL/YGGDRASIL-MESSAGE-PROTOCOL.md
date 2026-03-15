# YGGDRASIL MESSAGE PROTOCOL
### LoRa mesh design constraints and packet specification
_Owner: 04-TECHNE · Status: Design Draft · Updated: 2026-03-11_

---

## What YGGDRASIL Is

**YGGDRASIL** is the planned LoRa mesh network layer for VIDZUR.  
It allows ALETHEIA nodes to communicate in austere or grid-down environments where conventional networking is unavailable.

Think: multiple VIDZUR devices in a community, syncing knowledge progress and critical data over radio — no internet, no cellular, no infrastructure.

---

## The Hard Constraints (Design Everything Around These)

### Bandwidth
LoRa typical throughput: **300bps to 50kbps** depending on spread factor and range.  
Assume **1–5kbps** as your planning baseline for reliable long-range communication.

**What this means:**
- A 1KB message takes ~2 seconds at 5kbps
- A 10KB message takes ~20 seconds
- A 100KB message is impractical
- Images, audio, model weights — impossible
- JSON at typical verbosity — too slow for most use cases
- Short, packed binary messages — the only viable approach

### Range
LoRa range: 1–15km line of sight, 300m–2km in dense urban areas.  
Plan for a mesh where no two nodes need to be more than 5km apart with repeaters bridging gaps.

### Duty Cycle
Most LoRa frequencies have regulatory duty cycle limits (1% in EU, varies elsewhere).  
Design for **burst messaging, not continuous streams.**

### Power
LoRa nodes often run on battery. Minimize transmissions — every packet costs power.

---

## What Travels Over YGGDRASIL

### YES — designed for mesh
| Data Type | Size | Purpose |
|---|---|---|
| ConceptID references | ~30 bytes | "Node X has mastered physics.mechanics.newtons_first_law" |
| Status pings | ~10 bytes | Node alive, battery level, last sync |
| Emergency alerts | ~50 bytes | Distress signal, location, type |
| Sync heartbeats | ~20 bytes | "My latest snapshot hash is X" |
| Short text messages | <200 bytes | Inter-node communication |

### NO — stays local
| Data Type | Why Not |
|---|---|
| Model weights | Gigabytes — impossible |
| Full learner profiles | Kilobytes of JSON — too slow, privacy risk |
| Audio/video | Completely infeasible |
| Full session logs | Too large, too sensitive |
| Vault content | Too large |

---

## Recommended Serialization: MessagePack

Do not use JSON over LoRa. JSON is verbose — keys, quotes, brackets.

**MessagePack** is a binary serialization format that:
- Produces 20–50% smaller payloads than JSON
- Is human-readable when needed (JSON equivalent)
- Has libraries in Node.js (`msgpack` or `@msgpack/msgpack`)
- Is simple enough to implement on low-power hardware

**Alternative:** Protocol Buffers (more efficient, more complex to implement)  
**For MVP:** MessagePack is the right choice.

---

## Packet Format

Every YGGDRASIL message follows this structure:

```
HEADER (5 bytes)
  [1 byte]  Packet type
  [2 bytes] Source node ID
  [2 bytes] Destination node ID (0xFFFF = broadcast)

BODY (variable, max ~200 bytes for safe LoRa payload)
  MessagePack-encoded payload

CHECKSUM (2 bytes)
  CRC16 of header + body
```

### Packet Types

| Type Code | Name | Description |
|---|---|---|
| `0x01` | PING | Heartbeat — "I am alive" |
| `0x02` | PONG | Heartbeat response |
| `0x03` | CONCEPT_SYNC | "Learner X has status Y for ConceptID Z" |
| `0x04` | ALERT | Emergency distress signal |
| `0x05` | MESSAGE | Short text inter-node |
| `0x06` | SNAPSHOT_HASH | "My current data hash is X" — triggers sync if mismatch |
| `0x07` | SYNC_REQUEST | "Send me your state for concept X" |
| `0x08` | ACK | Acknowledgement of received packet |

---

## CONCEPT_SYNC Payload (MessagePack)

```
{
  learnerId: string,      // UUID — NOT a real name
  conceptId: string,      // e.g. "physics.mechanics.newtons_first_law"
  status: uint8,          // 0=unseen, 1=introduced, 2=struggling, 3=developing, 4=mastered
  timestamp: uint32       // Unix epoch seconds
}
```

Approximate size: ~80 bytes packed. Transmissible in ~0.1 seconds at 5kbps.

**Note:** Learner IDs over YGGDRASIL are UUIDs — never real names. This protects privacy if packets are intercepted.

---

## Node Identity

Each YGGDRASIL node needs:

| Field | Type | Notes |
|---|---|---|
| Node ID | uint16 | 2-byte unique ID — assigned manually or via discovery |
| Public Key | 32 bytes | Ed25519 — for message authentication |
| Alias | string | Human name (e.g. "ATHELSTAN") — stored locally, not transmitted |
| Routing Table | array | List of known neighbors with signal strength |

Node IDs should be assigned from a central registry (even a simple text file) to prevent collisions.

---

## Conflict Resolution: Last-Write-Wins with Vector Clocks

When two nodes have different mastery states for the same learner+concept:

**MVP (simple):** Last-write-wins — the record with the newer timestamp wins.

**Better (future):** Vector clocks — each node maintains a version counter, and conflicts are resolved by comparing version histories rather than wall clock time.

For MVP, last-write-wins is acceptable because:
- Single primary machine (ATHELSTAN) is authoritative
- PRAUS is a demo machine — its state is never authoritative
- Real multi-node sync is post-MVP

---

## Node Discovery

Nodes discover each other via broadcast PING:
1. On startup, transmit `PING` to `0xFFFF` (broadcast)
2. Any node that receives it responds with `PONG` including their node ID
3. Add responding node to routing table
4. Repeat PING every 5 minutes (respect duty cycle)

---

## Implementation Stack (Node.js)

| Concern | Library / Approach |
|---|---|
| LoRa hardware communication | Meshtastic firmware + `meshtasticjs` |
| Serial/USB to LoRa device | `serialport` npm package |
| MessagePack encoding | `@msgpack/msgpack` |
| SQLite local state | `better-sqlite3` |
| CRC16 checksum | `crc` npm package |

**Hardware:** Meshtastic-compatible LoRa devices (e.g. Heltec LoRa 32, LilyGo T-Beam).  
Meshtastic handles the mesh routing layer — YGGDRASIL sits on top of it.

---

## What to Design Next

Before writing any YGGDRASIL code, answer these questions:

1. **How many nodes in the initial deployment?** Design the node ID space accordingly.
2. **What LoRa hardware will ATHELSTAN use?** This determines which serial interface to target.
3. **Is Meshtastic firmware mandatory, or custom firmware?** Meshtastic saves months. Custom firmware gives full control.
4. **What is the minimum viable YGGDRASIL feature?** A single CONCEPT_SYNC between two nodes proves the system. Start there.

---

_Design decisions here affect vault structure, data models, and hardware procurement. Resolve before any YGGDRASIL code is written._
