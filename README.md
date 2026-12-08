# SwiftParcel — Courier Booking & Tracking System

### ITUE301 – Advanced Web Development Frameworks
### External Practical Examination – Set A

| Student Details | Information |
|---|---|
| Name | Patel Tirthkumar Harishbhai |
| Student ID | 24DCS089 |
| Batch | 5CSE2A |
| Subject | ITUE301 – Advanced Web Development Frameworks |
| Institution | CHARUSAT |
| Repository | itue301-exam-24DCS089-5CSE2A |

---

## 1. Project Overview

SwiftParcel is a full-stack courier booking and tracking platform developed using React with Vite, Express.js, and MongoDB with Mongoose.

The application allows customers to register, log in, book parcels from operational hubs, calculate estimated delivery charges, track parcel status, filter shipments, and cancel booked parcels.

Delivery agents have access to a protected, lazy-loaded Agent Panel. Agent-authorized REST APIs support hub availability management and forward-only parcel status updates.

The system implements JWT authentication, role-based authorization, database validation, in-memory caching, and asynchronous notifications to improve security, reliability, and performance.

---

## 2. Key Features

### Customer Features

- Customer registration and secure login.
- Protected customer routes.
- Parcel booking from operational hubs.
- Live estimated delivery charge calculation.
- Unique parcel tracking ID generation.
- Parcel tracking and status filtering.
- Coloured parcel status badges.
- Cancellation of booked parcels.
- Responsive and professional user interface.
- Loading, error, and empty states.

### Delivery Agent Features

- Role-based authentication and authorization.
- Protected Agent Panel.
- Lazy-loaded Agent Panel using React.lazy and Suspense.
- Hub operational status management through REST APIs.
- Forward-only parcel status updates through REST APIs.

### Backend Features

- Eight REST API endpoints.
- JWT authentication with one-hour expiry.
- Secure password hashing using bcryptjs.
- Custom middleware pipeline.
- MongoDB schema-level validation.
- Server-side business rule enforcement.
- Structured error handling.
- In-memory caching with expiration and invalidation.
- Non-blocking asynchronous notification processing.

---

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Frontend user interface |
| Vite 8 | Frontend development and production build |
| React Router DOM 7 | Client-side routing |
| Axios | API communication |
| HTML and CSS | Responsive user interface |
| Node.js | Backend runtime environment |
| Express.js | REST API development |
| MongoDB | Database storage |
| Mongoose | Schema validation and database operations |
| JSON Web Token (JWT) | Authentication and authorization |
| bcryptjs | Password hashing |
| node-cache | In-memory caching |
| EventEmitter | Event-driven asynchronous processing |
| dotenv | Environment variable management |
| CORS | Cross-origin resource sharing |
| Postman | REST API testing |
| Git and GitHub | Version control |

---

## 4. Project Folder Structure

```text
itue301-exam-24DCS089-5CSE2A/
├── .env.example
├── .gitignore
├── README.md
│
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
│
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

## 5. Prerequisites

Ensure the following software is installed before running the application:

- Node.js and npm
- MongoDB Community Server or MongoDB Atlas
- Git
- Postman
- MongoDB Compass (optional)

Verify the installation:

```bash
node -v
npm -v
git --version
```

---

## 6. Installation and Environment Configuration

### 6.1 Backend Installation

Open a terminal in the project root directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory using the provided `.env.example` file.

### Backend Environment Variables

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/swiftparcel
JWT_SECRET=your_super_secret_jwt_key_here
```

Replace the example JWT secret with a strong, private random secret.

The actual `.env` file must not be committed to GitHub. Only the `.env.example` file should be included in the repository.

### 6.2 Frontend Installation

Open a separate terminal from the project root directory:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory using the provided `.env.example` file.

### Frontend Environment Variables

```env
VITE_API_URL=http://localhost:5001
```

The frontend uses this environment variable to communicate with the Express backend.

---

## 7. MongoDB Setup

### 7.1 Database Connection

Start the local MongoDB server.

Connection URI:

```text
mongodb://127.0.0.1:27017
```

Database name:

```text
swiftparcel
```

The backend connects to MongoDB through Mongoose using the `MONGO_URI` environment variable.

### 7.2 Database Collections

| Collection | Purpose |
|---|---|
| Customer | Stores customer details, hashed passwords, and user roles |
| Hub | Stores courier hub details and operational status |
| Parcel | Stores parcel bookings, tracking details, charges, and delivery status |

All three schemas use timestamps to maintain creation and modification dates.

### 7.3 Hub Seeding

After installing backend dependencies, configuring environment variables, and starting MongoDB, execute the following from the project root:

```bash
cd backend
npm run seed
```

The seed script creates four courier hubs:

- Three operational hubs.
- One non-operational hub named Surat South Hub.

Operational hubs can be selected during parcel booking. Non-operational hubs are rejected by the backend.

---

## 8. Running the Application

### 8.1 Start the Backend

From the project root:

```bash
cd backend
npm start
```

Alternatively, from the backend directory:

```bash
node server.js
```

Backend URL:

```text
http://localhost:5001
```

### 8.2 Start the Frontend

Open another terminal from the project root:

```bash
cd frontend
npm run dev
```

Default frontend URL:

```text
http://localhost:5173
```

If port 5173 is occupied, Vite may use another available port, such as 5174.

Open the URL displayed in the terminal.

### 8.3 Production Build

From the frontend directory:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

Default production preview URL:

```text
http://localhost:4173
```

The production preview is used to verify lazy loading and JavaScript bundle splitting through Chrome DevTools.

---

## 9. Delivery Agent Account Setup

To create a delivery agent account for testing:

1. Register a new account using the frontend Create Account option or the registration API.
2. Open MongoDB Compass or mongosh.
3. Select the `swiftparcel` database.
4. Update the registered account's role from `customer` to `agent`.

Using mongosh:

```javascript
use swiftparcel

db.Customer.updateOne(
    { email: "agent@example.com" },
    { $set: { role: "agent" } }
)
```

Replace the example email with the actual registered test account email.

Log in again after updating the role to obtain a new JWT containing the agent role.

Public registration always creates a customer account. Agent and admin roles cannot be assigned through the registration API.

---

## 10. Task 1 – React Component Architecture, Routing and State Management

The frontend follows a reusable component-based architecture using React with Vite.

### 10.1 Pages and Routes

| Route | Component | Access |
|---|---|---|
| `/` | LoginPage | Public |
| `/book` | BookParcelPage | Authenticated |
| `/my-parcels` | MyParcelsPage | Authenticated |
| `/agent` | AgentPanel | Agent only |

React Router provides client-side navigation without full-page reloads.

### 10.2 Reusable Components

| Component | Responsibility |
|---|---|
| ParcelCard | Displays parcel details and conditional actions |
| NavBar | Provides navigation and logout functionality |
| ProtectedRoute | Protects authenticated and role-restricted routes |
| AuthContext | Maintains global authentication state |

AuthContext maintains:

- Customer information
- JWT token
- User role
- login()
- logout()

Unauthenticated users are redirected to the login page. Authenticated non-agent users attempting to access the Agent Panel are redirected to My Parcels.

### 10.3 ParcelCard Component

ParcelCard accepts the following props:

- trackingId
- destinationCity
- weightKg
- serviceType
- status
- charge
- onCancel

ParcelCard remains a presentational component and does not directly perform API requests.

### Parcel Status Colours

| Status | Colour |
|---|---|
| booked | Blue |
| in-transit | Orange |
| out-for-delivery | Purple |
| delivered | Green |
| cancelled | Grey |

The EXPRESS tag is displayed only for express parcels.

The Cancel button is displayed only when the parcel status is booked.

Clicking Cancel invokes `onCancel(trackingId)`.

### 10.4 Live Charge Calculation

The booking form uses controlled React state for:

- Origin hub
- Destination city
- Weight
- Service type

The parcel charge is calculated using:

```text
Standard Charge = ₹50 + (₹20 × Weight in kg)

Express Charge = Standard Charge × 1.5
```

The final charge is rounded to the nearest rupee.

Example:

```text
Weight = 2 kg
Service Type = Express

Standard Charge = 50 + (20 × 2)
                = ₹90

Express Charge = 90 × 1.5
               = ₹135
```

The estimated charge is derived during rendering rather than stored in a separate state variable.

---

## 11. Task 2 – API Consumption, Lazy Loading and Performance

### 11.1 API Integration

The frontend communicates with the Express backend using Axios.

The backend base URL is configured through `VITE_API_URL`.

Protected API requests include:

```text
Authorization: Bearer <token>
```

MyParcelsPage retrieves customer parcels using `useEffect()` and maintains separate states for:

- parcels
- loading
- error

The application provides:

- Loading indicators during API requests.
- Error messages when requests fail.
- Automatic logout and redirection for HTTP 401 responses.
- Client-side parcel status filtering.
- Parcel cancellation without refetching the complete parcel list.
- Booking confirmation with a unique tracking ID.

The status filter operates on the existing fetched parcel array without making additional API requests.

On failure, MyParcelsPage displays:

```text
Unable to load your parcels. Please try again.
```

### 11.2 Lazy Loading

The AgentPanel is loaded using `React.lazy()` and `Suspense`.

The loading fallback displays:

```text
Loading agent tools…
```

Role-based authorization prevents non-agent users from accessing the Agent Panel.

The AgentPanel is generated as a separate JavaScript chunk and is requested when the authorized agent route is opened.

### 11.3 Before-and-After Bundle-Size Measurements

The following measurements were recorded from Vite production builds:

| Build Version | Main JS Bundle | Gzip Size | AgentPanel Chunk |
|---|---:|---:|---|
| Before Lazy Loading | 340.78 kB | 109.25 kB | Not separate |
| After Lazy Loading | 342.13 kB | 109.92 kB | 0.82 kB |

### Build File Details

| Build | JavaScript Filename |
|---|---|
| Before lazy loading | `dist/assets/index-7oB_rO-p.js` |
| After lazy loading | `dist/assets/index-C80Bv1mg.js` |
| AgentPanel chunk | `dist/assets/AgentPanel-Bvnvtxuh.js` |

The separate AgentPanel chunk has a gzip size of 0.43 kB.

### Performance Analysis

After implementing lazy loading, the main JavaScript bundle increased slightly from 340.78 kB to 342.13 kB, resulting in an increase of 1.35 kB.

The gzip size increased by 0.67 kB.

Since AgentPanel is currently a lightweight component, the additional dynamic import, preload, and Suspense-related overhead may outweigh the size saved by extracting it.

However, AgentPanel is successfully separated into its own 0.82 kB JavaScript chunk. This allows agent-specific code to be loaded on demand rather than during normal non-agent navigation.

The primary benefit is route-level code splitting, which supports future expansion of agent functionalities without unnecessarily increasing the initial application bundle.

### 11.4 Network Verification

The production build can be inspected using Chrome DevTools:

1. Execute `npm run build`.
2. Execute `npm run preview`.
3. Open the production preview URL.
4. Open Chrome DevTools and select Network.
5. Enable Disable cache and Preserve log (or Keep log).
6. Select Slow 3G or the documented equivalent throttling profile.
7. Select the JS filter.
8. Observe the JavaScript files before opening AgentPanel.
9. Log in as an agent and open AgentPanel.
10. Verify that the separate AgentPanel chunk is requested.

---

## 12. Task 3 – Express REST API, Middleware and Authentication

### 12.1 REST API Endpoints

Backend URL:

```text
http://localhost:5001
```

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/v1/auth/register` | Public | Register a customer with a hashed password |
| POST | `/api/v1/auth/login` | Public | Verify credentials and issue JWT |
| GET | `/api/v1/hubs` | Public | Retrieve courier hubs |
| PATCH | `/api/v1/hubs/:id` | Agent | Toggle hub operational status |
| POST | `/api/v1/parcels` | Customer | Book a new parcel |
| GET | `/api/v1/parcels/my` | Customer | Retrieve authenticated customer's parcels |
| PATCH | `/api/v1/parcels/:id/cancel` | Owner only | Cancel an eligible parcel by tracking ID or document ID |
| PATCH | `/api/v1/parcels/:id/status` | Agent | Update parcel delivery status |

### 12.2 Middleware Pipeline

| Middleware | Purpose |
|---|---|
| requestLogger | Logs method, path, status code, and response time |
| authGuard | Verifies JWT and attaches authenticated user details |
| authorize | Restricts access based on user roles |
| validateParcel | Validates parcel input before database operations |
| notFound | Handles unknown routes with HTTP 404 |
| errorHandler | Returns structured error responses |

The middleware follows the required registration order:

```text
requestLogger
      ↓
express.json()
      ↓
API Routers
      ↓
404 Handler
      ↓
Global Error Handler
```

Protected routes execute authentication, authorization, and validation middleware before controller and database operations.

The requestLogger uses `res.on('finish')` to record the final response status and execution time.

Unknown routes are handled by the 404 handler, and application errors are processed by the global error handler registered last.

### 12.3 Authentication and Security

- Passwords are hashed using bcryptjs.
- JWT tokens contain user ID and role.
- JWT tokens expire after one hour.
- Protected endpoints require a valid Bearer token.
- Role-restricted endpoints use authorization middleware.
- Password hashes are excluded from API responses.
- Registration always assigns the customer role.
- Credentials and secrets are stored in environment variables.

### 12.4 Richardson Maturity Model

**Level 2 – HTTP Verbs and Status Codes**

The API uses resource-oriented URLs, appropriate HTTP methods, and standard HTTP status codes.

It does not implement HATEOAS hypermedia controls; therefore, it achieves Richardson Maturity Model Level 2.

### 12.5 HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 OK | Successful request |
| 201 Created | Resource created successfully |
| 400 Bad Request | Invalid input or business rule violation |
| 401 Unauthorized | Missing, invalid, or expired JWT |
| 403 Forbidden | Insufficient permissions |
| 404 Not Found | Resource or route not found |
| 409 Conflict | Duplicate database record |
| 500 Internal Server Error | Unexpected server error |

---

## 13. Task 4 – MongoDB Schema Design, Validation and Business Rules

### 13.1 Customer Schema

| Field | Requirement |
|---|---|
| name | Required |
| email | Required, unique, lowercase |
| password | Required, hashed, select: false |
| phone | String |
| role | customer, agent, or admin; default customer |

### 13.2 Hub Schema

| Field | Requirement |
|---|---|
| name | Required |
| city | Required |
| pincode | Required, six-digit pattern |
| isOperational | Boolean, default true |

### 13.3 Parcel Schema

| Field | Requirement |
|---|---|
| trackingId | Required, unique |
| customerId | Required, Customer reference |
| originHubId | Required, Hub reference |
| destinationCity | Required |
| weightKg | Required, minimum 0.1 and maximum 30 |
| serviceType | standard or express; default standard |
| charge | Minimum 0 |
| status | booked, in-transit, out-for-delivery, delivered, or cancelled; default booked |

All three schemas use:

```javascript
{ timestamps: true }
```

### 13.4 Database Indexing

The Parcel schema uses the following compound index:

```javascript
{ customerId: 1, createdAt: -1 }
```

This supports efficient customer-specific parcel retrieval and newest-first sorting.

### 13.5 Parcel Booking Rules

- The selected origin hub must exist and be operational.
- Parcel weight must be between 0.1 kg and 30 kg.
- Service type must be standard or express.
- The server calculates the delivery charge independently.
- Any charge supplied by the client is ignored.
- Every parcel receives a unique tracking ID.
- Successful booking returns HTTP 201 Created.

### 13.6 Parcel Cancellation Rules

- Only the parcel owner can cancel the parcel.
- Cancellation is permitted only when the status is booked.
- Unauthorized cancellation returns HTTP 403.
- Invalid cancellation status returns HTTP 400.

### 13.7 Parcel Status Transition Rules

Only delivery agents can update parcel status.

The permitted delivery sequence is:

```text
booked
   ↓
in-transit
   ↓
out-for-delivery
   ↓
delivered
```

Backward or skipped transitions are rejected with HTTP 400.

A booked parcel may also transition to cancelled through the cancellation endpoint.

### 13.8 Customer Parcel Retrieval

Customer parcels are:

- Filtered using the authenticated user's ID.
- Sorted by creation date in descending order.
- Populated with origin hub name and city.

The hub reference is populated using:

```javascript
.populate('originHubId', 'name city')
```

### 13.9 Database Error Handling

| Error | HTTP Status |
|---|---|
| Mongoose ValidationError | 400 Bad Request |
| Duplicate key error (11000) | 409 Conflict |
| Invalid ObjectId / CastError | 400 Bad Request |

Errors return meaningful structured JSON without exposing raw stack traces.

---

## 14. Task 5 – Caching and Event-Driven Asynchronous Processing

### 14.1 In-Memory Caching

The GET `/api/v1/hubs` endpoint uses node-cache to store frequently requested hub information.

| Property | Value |
|---|---|
| Caching library | node-cache |
| Cache key | hubs:all |
| Time to Live (TTL) | 60 seconds |
| Cache MISS | Data retrieved from MongoDB |
| Cache HIT | Data retrieved from memory |

The API includes an X-Cache response header.

For database responses:

```text
X-Cache: MISS
```

For cached responses:

```text
X-Cache: HIT
```

When an agent successfully updates a hub, the cache key is invalidated. The next GET request retrieves updated information from MongoDB.

### 14.2 Cache Response-Time Measurements

The following recorded measurements were obtained against the running Express backend and local MongoDB database.

Cache invalidation was performed between runs to obtain genuine MISS responses.

Endpoint:

```text
GET http://localhost:5001/api/v1/hubs
```

| Run | Cache MISS (ms) | Cache HIT (ms) |
|---|---:|---:|
| Run 1 | 4.85 | 0.90 |
| Run 2 | 2.17 | 0.76 |
| Run 3 | 1.89 | 0.63 |
| **Average** | **2.97** | **0.76** |

### Performance Interpretation

Caching reduced the average response time from 2.97 ms to 0.76 ms, achieving approximately 74.3% lower response time and a 3.9× response-time improvement by avoiding repeated MongoDB queries.

### 14.3 Event-Driven Background Processing

The application uses a custom class extending Node.js EventEmitter to perform asynchronous notification processing.

The shared EventEmitter instance is defined in:

```text
backend/events/parcelEvents.js
```

The notification listener is defined in:

```text
backend/listeners/notificationListener.js
```

After a parcel is successfully saved, the backend emits the `parcel-booked` event containing:

- Tracking ID
- Destination city
- Customer email

The listener simulates an SMS notification with a two-second delay.

The listener is registered once during server startup, and notification errors are caught and logged.

The backend returns HTTP 201 without waiting for the notification to finish.

### 14.4 Asynchronous Notification Evidence

Recorded server console output:

```text
[NOTIFY] start 2026-12-08T08:37:15.902Z | trackingId=SP17967190358998702 destination=Vadodara email=f_cust_1796719035145@swiftparcel.test

POST /api/v1/parcels 201 5 ms

[NOTIFY] done 2026-12-08T08:37:17.914Z | trackingId=SP17967190358998702
```

The requestLogger records HTTP 201 in 5 ms, while the simulated notification completes approximately two seconds later.

This demonstrates that background notification processing does not block the parcel booking API response.

### 14.5 Scaling Analysis

- With three backend instances behind a load balancer, node-cache maintains separate cached data in each instance, causing inconsistent responses and invalidation issues.
- An in-process EventEmitter handles events locally, and pending notifications may be lost if an instance crashes or restarts.
- Shared Redis caching and a durable message queue such as RabbitMQ or BullMQ can address these limitations.
- Externalizing cache and background job state supports stateless services and reliable horizontal scaling.

---

## 15. API Testing Examples

### 15.1 Successful Parcel Booking

Method: POST

URL:

```text
http://localhost:5001/api/v1/parcels
```

Authorization:

```text
Bearer <customer_token>
```

Request body:

```json
{
  "originHubId": "VALID_OPERATIONAL_HUB_ID",
  "destinationCity": "Vadodara",
  "weightKg": 2,
  "serviceType": "express"
}
```

Expected result:

```text
HTTP 201 Created
Charge: ₹135
Status: booked
```

### 15.2 Invalid Parcel Weight

Use the same endpoint with an invalid parcel weight:

```json
{
  "originHubId": "VALID_OPERATIONAL_HUB_ID",
  "destinationCity": "Vadodara",
  "weightKg": 35,
  "serviceType": "express"
}
```

Response:

```json
{
  "success": false,
  "message": "weightKg must be a number between 0.1 and 30."
}
```

HTTP status:

```text
400 Bad Request
```

### 15.3 Cache Testing

Send a GET request to:

```text
http://localhost:5001/api/v1/hubs
```

The first request after cache invalidation returns:

```text
X-Cache: MISS
```

A subsequent request within 60 seconds returns:

```text
X-Cache: HIT
```

After an authorized hub update, the next GET request returns MISS with updated hub information.

---

## 16. Testing Checklist

### Frontend Testing

- Verify customer registration and login.
- Verify protected routes and agent-only access.
- Verify live delivery charge estimation.
- Verify booking from operational hubs.
- Verify parcel listing and coloured status badges.
- Verify client-side status filtering.
- Verify booked-only parcel cancellation.
- Verify loading, error, and empty states.
- Verify responsive user interface.
- Verify production build and lazy loading.

### Backend Testing

- Test all eight REST API endpoints.
- Verify JWT authentication and expiry.
- Verify role-based authorization.
- Verify request body validation.
- Verify duplicate email handling.
- Verify parcel ownership restrictions.
- Verify server-side charge calculation.
- Verify operational hub validation.
- Verify forward-only status transitions.
- Verify structured error responses.

### Database and Performance Testing

- Verify Customer, Hub, and Parcel collections.
- Verify hub seeding.
- Verify saved parcel documents.
- Verify MongoDB schema validation.
- Verify compound indexing.
- Verify cache MISS and HIT responses.
- Verify cache invalidation.
- Verify asynchronous notification execution.
- Verify separate AgentPanel production chunk.

---

## 17. Security and Configuration Practices

The project follows these security practices:

- Password hashing using bcryptjs.
- JWT-based authentication.
- Role-based access control.
- Protected API endpoints.
- Server-side input validation.
- Database-level validation.
- Server-side delivery charge calculation.
- Environment-based credential management.
- Structured error responses without stack traces.
- Exclusion of real environment files and dependencies from GitHub.

The `.env.example` file provides configuration templates without exposing actual credentials.

---

## 18. Examination Submission

### Repository Name

```text
itue301-exam-24DCS089-5CSE2A
```

### Required PDF Report

```text
24DCS089_SetA_Report.pdf
```

The report must include:

1. MyParcelsPage showing ParcelCards, status badges, and filter.
2. Postman showing successful parcel booking with HTTP 201.
3. Postman showing a validation or database error with HTTP 400 or 409.
4. Build output showing the separate AgentPanel chunk.
5. DevTools Network tab demonstrating lazy loading under Slow 3G.
6. Postman response headers showing X-Cache: MISS and HIT.
7. Console logs demonstrating asynchronous notification processing.
8. MongoDB Compass or Atlas showing a saved Parcel document.

To obtain the final commit SHA:

```bash
git rev-parse HEAD
```

To obtain the repository URL:

```bash
git remote get-url origin
```

The public GitHub repository URL, final commit SHA, and PDF report must be submitted through the Google Form provided by the faculty.

---

## 19. Conclusion

SwiftParcel provides a full-stack courier booking and tracking system using React, Express.js, and MongoDB.

The application demonstrates reusable component architecture, client-side routing, global authentication state, REST API development, database validation, secure authentication, lazy loading, caching, and asynchronous processing.

The system is designed around the technical requirements of AWDF Set A and provides a professional, responsive interface with performance-oriented backend functionality.

---

**Developed By:** Patel Tirthkumar Harishbhai  
**Student ID:** 24DCS089  
**Batch:** 5CSE2A  
**Subject:** ITUE301 – Advanced Web Development Frameworks  
**Institution:** CHARUSAT  

**External Practical Examination – Set A**
