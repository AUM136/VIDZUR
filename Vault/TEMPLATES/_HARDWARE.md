---
tags: [HARDWARE, VIDZUR, INVENTORY]

type: HARDWARE-PROFILE

status: ACTIVE
---

  

# HARDWARE — [[CODENAME]]

  

**Codename:**

**Real Name / Model:**

**Role:**

**Location:**

**Last Updated:**

  

---

  

> [!tip] PROMPT 1 — NAME THIS FILE

> ```

> I am creating a hardware profile for a device in the VIDZUR project.

> The device codename is: [TYPE CODENAME HERE e.g. ATHELSTAN]

> The device real name/model is: [TYPE MODEL HERE e.g. Custom Desktop PC]

> Its role in VIDZUR is: [TYPE ROLE e.g. Primary dev machine, runs ALETHEIA]

>

> What should this file be named?

> Format: HARDWARE-[CODENAME]

> Example: HARDWARE-ATHELSTAN

> ```

  

---

  

## CORE SPECS

  

| Component | Spec | Notes |

|---|---|---|

| **CPU** | | |

| **CPU Cores / Threads** | | |

| **CPU Clock Speed** | | Base / Boost |

| **GPU** | | |

| **VRAM** | | Critical for Ollama models |

| **RAM** | | |

| **RAM Speed** | | |

| **Primary SSD** | | Brand + Model |

| **SSD Type** | | NVMe / SATA / HDD |

| **SSD Capacity** | | |

| **SSD Read/Write Speed** | | MB/s |

| **Secondary Storage** | | If any |

| **OS** | | |

| **OS Version** | | |

  

---

  

## NETWORK

  

| Component | Spec | Notes |

|---|---|---|

| **Internet Speed — Download** | | Mbps |

| **Internet Speed — Upload** | | Mbps |

| **WiFi Standard** | | WiFi 5 / WiFi 6 / 6E |

| **Ethernet** | | 1GbE / 2.5GbE / 10GbE |

| **Bluetooth** | | Version |

| **LoRa / YGGDRASIL Node** | | YES / NO / PLANNED |

| **LoRa Hardware** | | Module/dongle model if any |

| **BIFROST Sync** | | YES / NO |

  

---

  

## PORTS & CONNECTIVITY

  

| Port | Count | Notes |

|---|---|---|

| **USB-A** | | |

| **USB-C** | | |

| **Thunderbolt** | | |

| **HDMI / DisplayPort** | | |

| **SD Card Slot** | | |

| **3.5mm Audio** | | |

| **Other** | | |

  

---

  

## AI CAPABILITY

  

| Item | Spec | Notes |

|---|---|---|

| **Ollama Installed** | | YES / NO |

| **Ollama Version** | | |

| **NAMZU-CORE (phi3:mini)** | | RUNNING / NOT INSTALLED |

| **Other Models Loaded** | | List all |

| **Max Model Size (VRAM)** | | Estimated GB params |

| **CPU Inference Only** | | YES / NO — if no GPU |

| **ALETHEIA Running** | | YES / NO / URL |

| **ALETHEIA Port** | | e.g. localhost:3000 |

  

---

  

## POWER

  

| Item | Spec | Notes |

|---|---|---|

| **PSU Wattage** | | Desktop only |

| **Battery Capacity** | | Laptop/portable only — Wh |

| **Estimated Idle Draw** | | Watts |

| **Estimated Load Draw** | | Watts |

| **UPS Connected** | | YES / NO |

| **Off-Grid Capable** | | YES / NO / PLANNED |

  

---

  

## PROJECT STATUS

  

| Item | Status | Notes |

|---|---|---|

| **Device Status** | | ACTIVE / OFFLINE / PLANNED / RETIRED |

| **Primary Machine** | | YES / NO |

| **Demo Machine** | | YES / NO |

| **Vault Path** | | e.g. C:\VIDZUR\Vault\ |

| **BIFROST Path** | | Google Drive sync path |

| **Last Seen Online** | | Date |

  

---

  

## UPGRADE LOG

  

| Date | Component | Before | After | Reason |

|---|---|---|---|---|

| | | | | |

| | | | | |

| | | | | |

  

---

  

> [!example] PROMPT 2 — GENERATE UPGRADE RECOMMENDATION

> Copy this. Paste into Claude when you want upgrade advice.

> ```

> I am running VIDZUR — an offline-first Socratic AI education platform.

> My device codename is: [CODENAME]

>

> Current specs:

> CPU:

> GPU / VRAM:

> RAM:

> SSD:

>

> Current bottlenecks I notice:

> [describe any slowness, failures, limitations]

>

> My budget is approximately:

>

> Recommend the highest-impact upgrades for running Ollama models locally,

> Node.js/TypeScript development, and offline-first AI workloads.

> Prioritise by cost-to-performance ratio.

> ```

  

---

  

## NOTES

  

*Free space — quirks, known issues, workarounds, observations.*