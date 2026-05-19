# Full-Stack User & Address Management

A small admin app for viewing and modifying user profiles and their associated addresses.

- **Backend**: Java 17 / Spring Boot 3.3 (Maven) — runs on `http://localhost:8080`
- **Frontend**: React 18 + TypeScript + Material UI (Vite) — runs on `http://localhost:5173`
- **Data**: in-memory `List<User>` seeded at startup with 4 users and 1–3 addresses each. No database.

---

## Prerequisites

- **JDK 17+** (Eclipse Temurin recommended). Set `JAVA_HOME` and put `JAVA_HOME/bin` on `PATH`.
- **Node 18+** and **npm**.

---

## Setup & Run

Open two terminals.

### Terminal 1 — Backend

```powershell
cd backend
./mvnw.cmd spring-boot:run        # Windows
./mvnw spring-boot:run            # macOS / Linux
```

Backend is ready when you see `Started AssessmentApplication`. Verify:

```powershell
curl http://localhost:8080/api/users
```

### Terminal 2 — Frontend

```powershell
cd frontend
npm install        # only once after cloning
npm run dev
```

Open **http://localhost:5173**.

---

## Design Notes — User → Address Flow

The frontend has two routes:

- `/` — **User List**: an MUI `Table` showing name, email, and address count. Each row is clickable.
- `/users/:id` — **User Detail**: profile form on top, address list below.

**Why this shape:**

- **One detail page per user** keeps the model obvious to admins — there is no separate "addresses" route to discover.
- **Immediate per-operation writes** (not "save all" batches): edit profile → `PUT /users/{id}`; add/edit/delete one address → corresponding single-resource call. This keeps the API contract trivial — no diff logic on either side — and makes failures localized (a bad address edit doesn't block a profile save).
- **Optimistic local updates** in `useUserDetail` give snappy UX; if the API call fails, the hook reverts state and surfaces an error.
- **All fetches live in `src/api/usersApi.ts`** — components never call `fetch` directly. State and side effects live in custom hooks (`useUsers`, `useUserDetail`); pages compose hooks and pass data to presentational components.

---

## Stopping the Servers

`Ctrl+C` in each terminal.
