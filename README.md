# SwiftParcel — Courier Booking & Tracking System (Set A)

**Course:** ITUE301 · Open-Book Practical Examination (DEPSTAR, CHARUSAT)  
**Repository:** `itue301-exam-24DCS089-5CSE2A`

SwiftParcel is a full-stack courier booking and tracking platform built with React (Vite), Express.js, and MongoDB (Mongoose). Customers can book and track parcels, delivery agents can update parcel statuses and hub availability, and frequently read hub listings are served from an in-memory cache while booking notifications run asynchronously via Node.js `EventEmitter`.

---

## Tech Stack

- **Frontend:** React 19, Vite, React Router DOM, Axios
- **Backend:** Node.js, Express.js, Mongoose, JWT (`jsonwebtoken`), `bcryptjs`, `node-cache`, `cors`, `dotenv`
- **Database:** MongoDB

---

## Planned Project Structure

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

## MongoDB Setup Steps

1. Ensure **MongoDB Community Server** is installed and running locally on port `27017` (or use a MongoDB Atlas connection string).
2. Verify MongoDB is running via `mongosh` or MongoDB Compass using `mongodb://127.0.0.1:27017/swiftparcel`.
3. (Once backend is implemented) Run the hub seed script from `backend/` to insert the initial hubs:
   ```bash
   npm run seed
   ```
4. To create a delivery agent account, register a user via `POST /api/v1/auth/register` and update their `role` field to `"agent"` directly in MongoDB (Compass or `mongosh`).

---

## Environment Configuration

Copy `.env.example` to `.env` in both `backend/` and `frontend/` (never commit `.env` files):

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

## Running the Application

### 1. Backend (`backend/`)
```bash
cd backend
npm install
npm start        # or: node server.js
```
The Express API runs at `http://localhost:5001`.

### 2. Frontend (`frontend/`)
```bash
cd frontend
npm install
npm run dev
```
The React (Vite) app runs at `http://localhost:5173`.

---

## Task Analysis & Measurements

> The sections below will be populated with actual measured values after implementing and testing Tasks 2, 3, and 5.

### Task 2: Lazy Loading Bundle-Size Measurement
| Build Version | Main JS Bundle Filename &amp; Size | AgentPanel Chunk |
| --- | --- | --- |
| Before `React.lazy` (Baseline) | `dist/assets/index-7oB_rO-p.js` — `340.78 kB` (gzip `109.25 kB`) | _None (statically bundled)_ |
| After `React.lazy` | `dist/assets/index-C80Bv1mg.js` — `342.13 kB` (gzip `109.92 kB`) | `dist/assets/AgentPanel-Bvnvtxuh.js` — `0.82 kB` (gzip `0.43 kB`) |

**Bundle-Size Difference & Interpretation:**  
The main JS bundle changed by `+1.35 kB` (`340.78 kB` → `342.13 kB`, gzip `+0.67 kB`) while extracting `AgentPanel` into its own `0.82 kB` chunk (`AgentPanel-Bvnvtxuh.js`). Because `AgentPanel` is currently a lightweight placeholder, Vite's dynamic import/preload helper and `Suspense` fallback add slightly more overhead (~`1.35 kB`) to the main entry than the extracted `0.82 kB` component saves; however, code-splitting isolates the `/agent` bundle so non-agent customers never download agent-only code and ensures future agent features will not bloat the main bundle.

### Task 3: Richardson Maturity Model Level
**Level 2 (Resources, HTTP Verbs, and HTTP Status Codes):**  
The API exposes distinct resource-oriented URIs (`/api/v1/auth`, `/api/v1/hubs`, `/api/v1/parcels`) with semantically appropriate HTTP methods (`GET`, `POST`, `PATCH`). It communicates outcomes using standard HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`) without HATEOAS hypermedia controls, which corresponds to Richardson Maturity Model Level 2.

### Task 5: Hub Caching (`GET /api/v1/hubs`) Response-Time Measurements
| Run | Cache MISS (ms) | Cache HIT (ms) |
| --- | --- | --- |
| 1 | _Pending Postman measurement_ | _Pending Postman measurement_ |
| 2 | _Pending Postman measurement_ | _Pending Postman measurement_ |
| 3 | _Pending Postman measurement_ | _Pending Postman measurement_ |
| **Average** | _Pending_ | _Pending_ |

### Task 5: Scaling Analysis (Multiple Instances Behind a Load Balancer)
Running `node-cache` in three separate backend instances behind a load balancer causes per-instance cache inconsistency: each process stores its own isolated memory, so a `PATCH /api/v1/hubs/:id` invalidation (`cache.del`) clears only the single instance that handled the request while the other two instances keep serving stale hub data until TTL expiry. Similarly, an in-process `EventEmitter` fires listeners only inside the local Node.js process, meaning queued 2-second notifications are lost if that instance crashes or restarts before completion. To restore stateless service design and safe horizontal scaling, replace `node-cache` with a shared centralized cache such as **Redis** and replace the in-process `EventEmitter` with a durable **message queue** (such as RabbitMQ or BullMQ) processed by independent background workers. Because instances no longer hold local cache or job state, the load balancer can route any request to any instance interchangeably.
