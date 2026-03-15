---
tags:
  - VIDZUR
  - SESSION
  - <% tp.date.now("YYYY-MM") %>
type:
domain:
date: <% tp.date.now("YYYY-MM-DD") %>
time: <% tp.date.now("HH:mm") %>
---
<%*

const today = tp.date.now("YYYY-MM-DD-HHmm")
const fileName = await tp.system.prompt("📁 FILE NAME", today + "-")
const fileType = await tp.system.suggester(

  ["SESSION-LOG", "VAULT", "MNEMOSYNE", "SESSIONS", "DECISION", "ARTIFACT", "SKILL", "PROTOCOL", "PROFILE", "REFERENCE", "BUILD", "LOGOS"],

  ["SESSION-LOG", "VAULT", "MNEMOSYNE", "SESSIONS", "DECISION", "ARTIFACT", "SKILL", "PROTOCOL", "PROFILE", "REFERENCE", "BUILD", "LOGOS"],

  true,

  "📄 FILE TYPE — pick one"

)

const domain = await tp.system.suggester(

  ["000-ARIADNE", "01-EDU", "02-TERRA", "03-FOUNDRY", "04-TECHNE", "05-PANTHEON", "06-PRAXIS", "07-ARACHION", "08-LOGOS", "09-MYSTERIUM"],

  ["000-ARIADNE", "01-EDU", "02-TERRA", "03-FOUNDRY", "04-TECHNE", "05-PANTHEON", "06-PRAXIS", "07-ARACHION", "08-LOGOS", "09-MYSTERIUM"],

  true,

  "🏛️ DOMAIN — pick one"

)

const device = await tp.system.suggester(

  ["ATHELSTAN", "PRAUS"],

  ["ATHELSTAN", "PRAUS"],

  true,

  "💻 DEVICE"

)

await tp.file.rename(fileName)

-%>

---
tags: [vidzur, <% fileType.toLowerCase() %>, <% tp.date.now("YYYY-MM") %>]
type: <% fileType %>
domain: <% domain %>
device: <% device %>
date: <% tp.date.now("YYYY-MM-DD") %>
time: <% tp.date.now("HH:mm") %>
# <% fileName %>
**Type:** <% fileType %> | **Domain:** [[<% domain %>]] | **Device:** <% device %>

---
## CONTENT

"'{DOES-THE-WALKER-CHOOSE-THE-PATH-OR-DOES-THE-PATH-CHOOSE-THE-WALKER-??}
"

---
## DECISION

  **Decision:**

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

