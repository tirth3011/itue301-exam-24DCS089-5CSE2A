# SwiftParcel — Courier Booking & Tracking System (Set A)

**Name:** Patel Tirthkumar Harishbhai

**ID:** 24DCS089

**Course:** ITUE301 · External Practical Exam

**Repository:** `itue301-exam-24DCS089-5CSE2A`

SwiftParcel is a full-stack regional courier booking and tracking platform built with React (Vite), Express.js, and MongoDB (Mongoose). Customers register, sign in, book parcels from operational hubs with live fare estimates, filter their shipments, and cancel booked parcels. Delivery agents access a lazy-loaded Agent Panel and manage hub availability and forward-only parcel status transitions. Frequently read hub listings are cached in memory via `node-cache`, and booking SMS notifications run asynchronously via a Node.js `EventEmitter`.

---

## Features & Tech Stack

- **Frontend:** React 19, Vite 8, React Router DOM 7, Axios
  - Protected routes (`/book`, `/my-parcels`) and role-restricted route (`/agent`)
  - Presentational `ParcelCard` with status colour-map pill badges, conditional `EXPRESS` tag, and conditional `Cancel` action
  - Live render-time charge estimation (`₹50 + ₹20 × weightKg`, `× 1.5` for express, rounded)
  - Code-split `AgentPanel` via `React.lazy` + `Suspense`
- **Backend:** Node.js, Express.js, Mongoose, JWT (`jsonwebtoken`), `bcryptjs`, `node-cache`, `cors`, `dotenv`
  - Custom middleware pipeline (`requestLogger`, `authGuard`, `authorize`, `validateParcel`, `notFound`, `errorHandler`)
  - MongoDB collections `Customer`, `Hub`, and `Parcel` with schema validation and `{ customerId: 1, createdAt: -1 }` compound index
  - In-memory caching (`node-cache`, 60s TTL) with `X-Cache: MISS | HIT` headers and invalidation on hub toggle
  - Non-blocking `EventEmitter` notification listener with 2s simulated SMS dispatch
- **Database:** MongoDB

---

## Project Folder Structure

```text
itue301-exam-24DCS089-5CSE2A/
├── .env.example
├── .gitignore
├── README.md
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── hubController.js
│   │   └── parcelController.js
│   ├── events/
│   │   └── parcelEvents.js
│   ├── listeners/
│   │   └── notificationListener.js
│   ├── middleware/
│   │   ├── authGuard.js
│   │   ├── authorize.js
│   │   ├── errorHandler.js
│   │   ├── notFound.js
│   │   ├── requestLogger.js
│   │   └── validateParcel.js
│   ├── models/
│   │   ├── Customer.js
│   │   ├── Hub.js
│   │   └── Parcel.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── hubRoutes.js
│   │   └── parcelRoutes.js
│   ├── utils/
│   │   └── cache.js
│   ├── .env.example
│   ├── package.json
│   ├── seed.js
│   └── server.js
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── client.js
    │   ├── components/
    │   │   ├── NavBar.jsx
    │   │   ├── ParcelCard.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── pages/
    │   │   ├── AgentPanel.jsx
    │   │   ├── BookParcelPage.jsx
    │   │   ├── LoginPage.jsx
    │   │   └── MyParcelsPage.jsx
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── .env.example
    ├── index.html
    ├── package.json
    └── vite.config.js
```

---

## MongoDB Setup, Hub Seeding & Test Agent Setup

1. Start **MongoDB** locally on `mongodb://127.0.0.1:27017` (database name: `swiftparcel`).
2. Seed the initial hubs (3 operational + 1 non-operational `Surat South Hub`):
   ```bash
   cd backend
   npm run seed
   ```
3. To create a **delivery agent account** for testing agent-only routes:
   - Register a user via `POST /api/v1/auth/register` (or the frontend **Create Account** tab).
   - Update their `role` directly in MongoDB (`mongosh` or MongoDB Compass):
     ```javascript
     db.Customer.updateOne({ email: "agent@example.com" }, { $set: { role: "agent" } })
     ```

---

## Environment Configuration

Copy `.env.example` to `.env` in both `backend/` and `frontend/` (real `.env` files are excluded by `.gitignore`):

### `backend/.env`
```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/swiftparcel
JWT_SECRET=your_super_secret_jwt_key_here
```

### `frontend/.env`
```env
VITE_API_URL=http://localhost:5001
```

---

## Installation & Running Instructions

### 1. Backend (`backend/`)
```bash
cd backend
npm install
npm start        # or: node server.js
```
Express API runs at `http://localhost:5001`.

### 2. Frontend (`frontend/`)
```bash
cd frontend
npm install
npm run dev      # development server at http://localhost:5173
```
For production bundle preview (used for lazy-loading Slow 3G checks):
```bash
npm run build
npm run preview  # preview server at http://localhost:4173
```

---

## REST API Endpoints (`/api/v1`)

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| `POST` | `/api/v1/auth/register` | Public | Register a customer (`bcrypt` hash, role always `customer`) |
| `POST` | `/api/v1/auth/login` | Public | Verify password and issue 1h JWT (`{ id, role }`) |
| `GET` | `/api/v1/hubs` | Public | List hubs (`node-cache` 60s TTL, `X-Cache: MISS/HIT`) |
| `PATCH` | `/api/v1/hubs/:id` | Agent | Toggle `isOperational` and invalidate `hubs:all` cache |
| `POST` | `/api/v1/parcels` | Customer | Validate & book parcel, compute charge server-side, emit `parcel-booked` |
| `GET` | `/api/v1/parcels/my` | Customer | List logged-in customer's parcels (newest first, populated `originHubId`) |
| `PATCH` | `/api/v1/parcels/:id/cancel` | Owner only | Cancel parcel by `trackingId` or `_id` if status is `booked` |
| `PATCH` | `/api/v1/parcels/:id/status` | Agent | Advance status forward-only (`booked → in-transit → out-for-delivery → delivered`) |

---

## Task 3: Richardson Maturity Model Level

**Level 2 (Resources, HTTP Verbs, and HTTP Status Codes):**  
The API exposes distinct resource-oriented URIs (`/api/v1/auth`, `/api/v1/hubs`, `/api/v1/parcels`) with semantically appropriate HTTP methods (`GET`, `POST`, `PATCH`). It communicates outcomes using standard HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`) without HATEOAS hypermedia controls, which corresponds to Richardson Maturity Model Level 2.

---

## Task 2: Lazy Loading Bundle-Size Measurement

| Build Version | Main JS Bundle Filename &amp; Size | AgentPanel Chunk |
| --- | --- | --- |
| Before `React.lazy` (Baseline) | `dist/assets/index-7oB_rO-p.js` — `340.78 kB` (gzip `109.25 kB`) | _None (statically bundled)_ |
| After `React.lazy` | `dist/assets/index-C80Bv1mg.js` — `342.13 kB` (gzip `109.92 kB`) | `dist/assets/AgentPanel-Bvnvtxuh.js` — `0.82 kB` (gzip `0.43 kB`) |

**Bundle-Size Difference & Interpretation:**  
The main JS bundle changed by `+1.35 kB` (`340.78 kB` → `342.13 kB`, gzip `+0.67 kB`) while extracting `AgentPanel` into its own `0.82 kB` chunk (`AgentPanel-Bvnvtxuh.js`). Because `AgentPanel` is currently a lightweight placeholder, Vite's dynamic import/preload helper and `Suspense` fallback add slightly more overhead (~`1.35 kB`) to the main entry than the extracted `0.82 kB` component saves; however, code-splitting isolates the `/agent` bundle so non-agent customers never download agent-only code and future agent features will not bloat the main bundle.

---

## Task 5: Hub Caching (`GET /api/v1/hubs`) Response-Time Measurements

Measured against the live Express server (`http://localhost:5001/api/v1/hubs`) and local MongoDB using cache invalidation (`PATCH /api/v1/hubs/:id`) between runs so each `MISS` queried MongoDB genuinely:

| Run | Cache MISS (ms) | Cache HIT (ms) |
| --- | --- | --- |
| 1 | `4.85` | `0.90` |
| 2 | `2.17` | `0.76` |
| 3 | `1.89` | `0.63` |
| **Average** | **`2.97`** | **`0.76`** |

**Interpretation:**  
Serving the hub list from `node-cache` reduced average response time from `2.97 ms` (`MISS`) to `0.76 ms` (`HIT`)—roughly **3.9× faster**—because in-memory lookups avoid MongoDB query execution, network socket round-trips, and document deserialization.

---

## Task 5: Asynchronous Notification Evidence

Sample server console output captured during `POST /api/v1/parcels` (confirming `requestLogger` logs HTTP `201` in `5 ms` before `[NOTIFY] done` completes 2 seconds later):

```text
[NOTIFY] start 2026-12-08T08:37:15.902Z | trackingId=SP17967190358998702 destination=Vadodara email=f_cust_1796719035145@swiftparcel.test
POST /api/v1/parcels 201 5 ms
[NOTIFY] done 2026-12-08T08:37:17.914Z | trackingId=SP17967190358998702
```

---

## Task 5: Scaling Analysis (Multiple Instances Behind a Load Balancer)

Running `node-cache` in three separate backend instances behind a load balancer causes per-instance cache inconsistency: each process stores its own isolated memory, so a `PATCH /api/v1/hubs/:id` invalidation (`cache.del`) clears only the single instance that handled the request while the other two instances keep serving stale hub data until TTL expiry. Similarly, an in-process `EventEmitter` fires listeners only inside the local Node.js process, meaning queued 2-second notifications are lost if that instance crashes or restarts before completion. To restore stateless service design and safe horizontal scaling, replace `node-cache` with a shared centralized cache such as **Redis** and replace the in-process `EventEmitter` with a durable **message queue** (such as RabbitMQ or BullMQ) processed by independent background workers. Because instances no longer hold local cache or job state, the load balancer can route any request to any instance interchangeably.

---

## Testing Checklist

1. **Database & Seeding:** Run `npm run seed` in `backend/` and verify 4 documents in `Hub` (including `Surat South Hub` with `isOperational: false`).
2. **Backend API (`npm start` in `backend/`):** Test all 8 endpoints in Postman (`201` register, `409` duplicate email, `200` login, `401` missing/invalid JWT, `403` role/owner guard, `400` validation/`CastError`/non-operational hub/invalid transition, `X-Cache: MISS` & `HIT`, and non-blocking `[NOTIFY] done` logs).
3. **Frontend (`npm run lint`, `npm run build`, `npm run preview` in `frontend/`):** Verify Login/Registration, `/book` live charge estimate and operational hub restriction, `/my-parcels` status filter and live cancel update, `/agent` redirect for customers, and separate `AgentPanel` chunk loading under Slow 3G.
