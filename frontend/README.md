# Frontend — NextStep

React 18 / Vite 6 single-page application built on the [Base44](https://base44.com) platform.

For full project documentation, setup instructions, and architecture details, see the [root README](../README.md).

---

## Base44 notes

- The `base44/` directory contains Base44 configuration and entity schemas. Do not rename or restructure it — Base44 tooling depends on this layout.
- The `base44/entities/` files define schemas for managed entities: `CVProfile`, `ChatConversation`, `JobApplication`, `UserProgress`. Changes here affect the Base44-managed backend.
- Any code pushed to this repository is automatically reflected in the Base44 Builder. To publish a new version, open [app.base44.com](https://app.base44.com) and click **Publish**.

---

## Environment variables

Copy `.env.example` to `.env.local` and fill in the values:

```bash
cp .env.example .env.local
```

| Variable | Description |
|---|---|
| `VITE_BASE44_APP_ID` | Base44 application ID (from Base44 project settings) |
| `VITE_BASE44_APP_BASE_URL` | Base44 application base URL |
| `VITE_API_BASE_URL` | URL of the running FastAPI backend (default: `http://localhost:8000`) |

---

## Commands

```bash
npm install        # install dependencies
npm run dev        # start dev server at http://localhost:5173
npm run build      # production build → dist/
npm run lint       # ESLint
npm run typecheck  # TypeScript / JSConfig type check
```

---

## Key directories

| Path | Purpose |
|---|---|
| `src/api/` | Base44 SDK client initialisation |
| `src/backend/NextStepAPI.js` | All calls to the custom FastAPI backend |
| `src/lib/careerData.js` | Career data used directly by the frontend UI |
| `src/pages/dev/` | Development-only pages — excluded from production builds |