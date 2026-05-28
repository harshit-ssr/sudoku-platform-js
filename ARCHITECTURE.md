# 🏗️ Technical Architecture Document

This document outlines the architectural design, microservices structure, and technical decisions for the Web Gaming Platform (Sudoku & Tic-Tac-Toe).

---

## 1. High-Level Architecture Overview

The platform adopts a **microservices architecture** to ensure modularity, independent scalability, and separation of concerns. The system is divided into four main domains:
1. **Client / UI Layer:** The frontend application handling user interactions.
2. **API Gateway / Backend Core:** Handles RESTful requests, user management, and deterministic game logic (Sudoku).
3. **Real-Time Engine:** A dedicated WebSocket service specifically for low-latency multiplayer state synchronization (Tic-Tac-Toe).
4. **AI Proxy Service:** A specialized service that acts as a secure intermediary between the platform and external Large Language Models.

---

## 2. Microservices Breakdown

### 2.1. Frontend Service (React / Vite)
- **Role:** Delivers the Single Page Application (SPA) to the user's browser.
- **Tech Stack:** React, Vite, Tailwind CSS, Zustand (or Redux) for global state management.
- **Responsibilities:**
  - Rendering game boards and menus.
  - Handling Google SSO flow (client-side redirects and token passing).
  - Managing active WebSocket connections for multiplayer games.
  - Displaying leaderboards and AI chat interfaces.
- **Communication:** HTTP REST to the API Gateway, WebSockets to the Real-Time Service.

### 2.2. Backend API Gateway (Node.js / Express)
- **Role:** The primary entry point for standard platform requests.
- **Tech Stack:** Node.js, Express.js, Prisma/Sequelize ORM.
- **Responsibilities:**
  - **Authentication:** Verifying Google OAuth tokens and issuing JWTs for internal service authentication.
  - **Game Logic (Sudoku):** Executing algorithms to generate valid 9x9 grids, punching holes based on requested difficulty (Easy, Medium, Hard), and validating submitted solutions.
  - **Data Management:** Creating/updating player profiles, fetching leaderboards, and recording match histories.
- **Communication:** Reads/Writes to PostgreSQL. Validates JWTs for the Frontend.

### 2.3. Real-Time Service (Socket.io / Native WebSockets)
- **Role:** Handles high-frequency, low-latency multiplayer game states.
- **Tech Stack:** Node.js, Socket.io (or `ws`).
- **Responsibilities:**
  - **Matchmaking:** Placing players into queues and creating game "rooms" when matches are found.
  - **State Synchronization (Tic-Tac-Toe):** Broadcasting X/O placements, validating win conditions in real-time, and managing player disconnections.
  - **Event Emitting:** Sending end-of-match payloads back to the API Gateway (or directly to the DB/message queue) to record wins/losses.
- **Scaling Considerations:** Requires a Redis Pub/Sub adapter if scaled horizontally across multiple Kubernetes pods to ensure users connected to different pods can still play against each other.

### 2.4. AI Support Bot Service
- **Role:** A dedicated worker/proxy for LLM interactions.
- **Tech Stack:** Node.js / Python (FastAPI).
- **Responsibilities:**
  - Receiving user chat messages from the Frontend.
  - Injecting platform context (e.g., "The user is currently playing Sudoku on Hard mode").
  - Routing prompts to external providers (OpenAI, Gemini, Anthropic).
  - Streaming responses back to the client.
- **Security:** Hiding API keys from the client and implementing rate limiting to prevent abuse.

---

## 3. Database Schema Design (PostgreSQL)

The platform relies on a relational database structure for robust data integrity.

### `Users` Table
- `id` (UUID, Primary Key)
- `google_id` (String, Unique)
- `email` (String, Unique)
- `username` (String)
- `avatar_url` (String)
- `created_at` (Timestamp)

### `Matches` Table (Game History)
- `id` (UUID, Primary Key)
- `game_type` (Enum: `SUDOKU`, `TIC_TAC_TOE`)
- `status` (Enum: `COMPLETED`, `ABANDONED`)
- `winner_id` (UUID, Foreign Key -> Users) - *Nullable for draws/Sudoku*
- `duration_seconds` (Integer)
- `played_at` (Timestamp)

### `Leaderboard_Stats` Table
- `user_id` (UUID, Foreign Key -> Users)
- `sudoku_completed` (Integer)
- `sudoku_best_time` (Integer)
- `tic_tac_toe_wins` (Integer)
- `tic_tac_toe_losses` (Integer)
- `tic_tac_toe_draws` (Integer)

---

## 4. Authentication Flow

1. User clicks "Login with Google" on the **Frontend**.
2. Frontend redirects to Google OAuth / Firebase.
3. User logs in, Google redirects back to Frontend with an authentication token/code.
4. Frontend sends token to the **Backend API Gateway**.
5. Backend verifies the token with Google/Firebase.
6. Backend checks if the user exists in the **PostgreSQL** `Users` table. If not, it creates a new record.
7. Backend generates a secure **JWT** and returns it to the Frontend.
8. Frontend includes this JWT in the Authorization header for all subsequent HTTP requests and passes it during the WebSocket handshake with the **Real-Time Service**.

---

## 5. Deployment Strategy (Docker & Kubernetes)

### Containerization
Every service (Frontend, API Gateway, Real-Time Service, AI Bot) contains its own `Dockerfile`. For local development, a `docker-compose.yml` file orchestrates all services along with a local PostgreSQL instance.

### Kubernetes (Production)
- **Ingress Controller:** Routes traffic to the Frontend, API Gateway (e.g., `/api/*`), and Real-Time Service (e.g., `/socket.io/*`) based on path.
- **Deployments & Pods:**
  - *API Gateway:* Highly available, auto-scaled based on CPU utilization.
  - *Real-Time Service:* Scaled manually or via custom metrics (concurrent connections). Uses session affinity (sticky sessions) if required by Socket.io, backed by Redis for multi-pod synchronization.
- **ConfigMaps & Secrets:** Manages environment variables and sensitive API keys.

### CI/CD (GitHub Actions)
- **Continuous Integration:** Every PR triggers a workflow that lints the code, runs unit tests (e.g., Sudoku logic verification), and attempts a Docker build.
- **Continuous Deployment:** Merges to `main` trigger a pipeline that builds production Docker images, pushes them to a container registry, and applies rolling updates to the Kubernetes cluster.
