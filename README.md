# RoadMitra

**Community-driven road safety and emergency roadside assistance platform** built from scratch using the **MERN Stack** (MongoDB, Express.js, React, Node.js) with React + TypeScript on the frontend, Node.js + Express.js (JavaScript ES Modules) on the backend, Tailwind CSS, JWT authentication, and Socket.IO (planned in upcoming phases).

> **Current Stage:** Phase 01 — Project initialization, monorepo scaffolding, responsive visual foundation, and Express health-check integration.

---

## Project Structure

```text
RoadMitra/
├── client/          # React 19 + TypeScript + Vite + Tailwind CSS v4 + React Router
├── server/          # Node.js + Express (JavaScript ES Modules) REST API
├── .env.example     # Environment variable placeholders (no secrets)
├── .gitignore
├── package.json     # Root scripts to run client & server together
└── README.md
```

---

## Getting Started

### Prerequisites
- Node.js 22+ (LTS recommended; uses built-in `node --watch` for backend dev reload)
- npm 10+

### Installation

```bash
npm run install:all
```

### Environment Setup

Copy the example environment files (no database credentials are required for Phase 01):

```bash
# Backend
cp server/.env.example server/.env

# Frontend
cp client/.env.example client/.env
```

*(On Windows PowerShell, use `Copy-Item server\.env.example server\.env` and `Copy-Item client\.env.example client\.env`.)*

### Run Development Servers

Start both frontend and backend together:

```bash
npm run dev
```

Or run them individually:

```bash
npm run dev:server   # Express API on http://localhost:5000
npm run dev:client   # Vite React app on http://localhost:5173
```

### Build & Type Check

```bash
npm run typecheck    # TypeScript check for client
npm run build        # Bundle client for production (server runs directly with Node.js)
```

---

## Available API Endpoints (Phase 01)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Returns API operational status and active environment |

Example response:

```json
{
  "success": true,
  "message": "RoadMitra API is running",
  "environment": "development"
}
```

---

## Planned Roadmap

- **Phase 00:** Existing project analysis & MERN architecture planning
- **Phase 01:** Project initialization, Git setup, and client/server scaffolding *(current)*
- **Phase 02:** MongoDB Atlas connection & Mongoose models (`2dsphere` + TTL indexes)
- **Phase 03:** Authentication (Email/Password, JWT refresh rotation, Google OAuth)
- **Phase 04:** Incident CRUD, geospatial nearby search, responder lifecycle & uploads
- **Phase 05:** Real-time alerts and live locations via Socket.IO
- **Phase 06–10:** Frontend map, SOS dispatch, active missions, profile, hardening, tests & deployment
