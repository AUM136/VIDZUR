# FOUNDRY — ALETHEIA-MVP UPLOAD FIX
**Date:** 2026-03-09  
**Status:** ACTIVE  
**Vault location:** 04-FOUNDRY/

---

## THE PROBLEM

`aletheia-mvp` contains a `node_modules` folder with ~1,464 npm package files.  
Google Drive cannot handle them — case conflicts on README files, upload stalls.  
**node_modules must never be uploaded to Google Drive.**  
It is auto-generated. It is not your code. It belongs to npm.

---

## THE FIX — ADD .gitignore

Create a file called `.gitignore` in `C:\VIDZUR\aletheia-mvp\` with this content:

```
node_modules/
.env
*.log
dist/
build/
.DS_Store
```

This tells any sync tool (including Google Drive desktop app) to ignore these folders.

---

## CORRECT UPLOAD — MANUAL METHOD

If uploading via browser drag-and-drop, upload these folders only:

```
aletheia-mvp/
├── src/              ← your actual code
├── public/           ← static assets
├── package.json      ← dependency list (not the dependencies themselves)
├── package-lock.json
├── .env.example      ← template only, never .env itself
└── README.md         ← your project readme only
```

Do NOT upload:
```
node_modules/         ← 1,464 files, not your code
.env                  ← contains secrets
dist/ or build/       ← generated output, not source
```

---

## TO RESTORE node_modules ON ANY MACHINE

Navigate to aletheia-mvp folder and run:
```
npm install
```

That rebuilds the entire node_modules from package.json in ~2 minutes.  
This is why you never need to store or transfer node_modules.

---

## ARIADNE RULE ADDITION

```
RULE-009: node_modules is never uploaded to Google Drive or any sync service.
          Run npm install to regenerate on any machine.
          .gitignore must exist in all Node.js project folders.
```

---

*Add RULE-009 to [[RULES]]*
