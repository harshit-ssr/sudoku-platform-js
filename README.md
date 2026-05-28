# 🎮 Web Gaming Platform: Sudoku & Tic-Tac-Toe

![Platform Status](https://img.shields.io/badge/Status-In%20Development-yellow)
![Tech Stack](https://img.shields.io/badge/Stack-React%20%7C%20Node.js%20%7C%20PostgreSQL-blue)

## 📖 Project Overview

This project is a modern, microservices-based web gaming platform designed to support both single-player and real-time multiplayer games. The platform initially launches with two classic games: **Sudoku** (single-player) and **Tic-Tac-Toe** (real-time multiplayer). 

Beyond gameplay, the platform features a robust ecosystem including secure Google Single Sign-On (SSO) authentication, global leaderboards, persistent user game histories, and an integrated AI Support Bot to assist users.

## 🏗️ Architecture Diagram

```text
                                 +-------------------------+
                                 |                         |
                                 |   Frontend UI (React)   |
                                 |                         |
                                 +---+----------+------+---+
                                     |          |      |
                    HTTP (REST/GraphQL)       |      | WebSockets
                    +----------------+          |      |
                    |                           |      |
           +--------v--------+         +--------v------v--------+
           |                 |         |                        |
           | AI Support Bot  |         |   Real-Time Service    |
           |   (LLM Proxy)   |         | (Socket.io/Tic-Tac-Toe)|
           |                 |         |                        |
           +-----------------+         +------------------------+
                                                |
           +------------------------------------v---------------+
           |                                                    |
           |                Backend API Gateway                 |
           |    (Node.js/Express, Auth, Sudoku Generation)      |
           |                                                    |
           +---+--------------------------------------------+---+
               |                                            |
               |                                            |
      +--------v---------+                         +--------v---------+
      |                  |                         |                  |
      | PostgreSQL DB    |                         |  Redis (Cache/   |
      | (Users, History, |                         |  PubSub logic)   |
      |  Leaderboards)   |                         |   *Optional      |
      +------------------+                         +------------------+
```

*(For a deep dive into the system design, see [ARCHITECTURE.md](ARCHITECTURE.md))*

## 🚀 Core Features

- **Google Single Sign-On (SSO):** Secure and seamless user authentication using Firebase Auth / NextAuth.
- **Single-Player Sudoku:** Algorithmic generation of valid Sudoku boards with variable difficulty (hole-punching). Includes real-time UI highlighting for invalid moves.
- **Real-Time Multiplayer Tic-Tac-Toe:** Matchmaking system and instant state synchronization using WebSockets.
- **Persistent Player Profiles:** Dynamic profiles displaying win/loss ratios, match histories, and overall statistics.
- **Global Leaderboards:** Real-time ranking system fetching dynamic data directly from the PostgreSQL database.
- **AI Support Bot:** Integrated chat interface allowing users to query an external LLM for platform assistance, rules, and general help.

## 💻 Tech Stack

### Frontend
- **Framework:** React (Vite)
- **Styling:** Tailwind CSS

### Backend & Real-Time
- **API Gateway:** Node.js with Express
- **Real-Time Engine:** Socket.io (or native WebSockets)
- **AI Integration:** LLM API Endpoints (e.g., OpenAI, Gemini, or Anthropic via API proxy)

### Data & Auth
- **Database:** PostgreSQL
- **Authentication:** Google OAuth (via Firebase Auth or NextAuth)

### DevOps & Deployment
- **Containerization:** Docker & Docker Compose
- **Orchestration:** Kubernetes (K8s)
- **CI/CD:** GitHub Actions

## 🛠️ Local Setup Instructions

We use Docker to easily spin up all microservices and databases locally.

### Prerequisites
- [Docker](https://www.docker.com/get-started) and [Docker Compose](https://docs.docker.com/compose/install/)
- Node.js v18+ (for local, non-containerized development if needed)

### Steps to Run

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/gaming-platform.git
   cd gaming-platform
   ```

2. **Configure Environment Variables:**
   Copy the example environment files and fill in your keys (Database credentials, Google OAuth keys, LLM API keys).
   ```bash
   cp .env.example .env
   ```

3. **Start the containers:**
   Run the following command to build and spin up the frontend, API gateway, real-time service, and PostgreSQL database.
   ```bash
   docker-compose up --build
   ```

4. **Access the application:**
   - Frontend UI: `http://localhost:5173`
   - API Gateway: `http://localhost:3000`
   - Real-Time Service: `http://localhost:3001`

## 🌍 Deployment Strategy

The application is built to be cloud-native and highly scalable.

1. **Continuous Integration/Continuous Deployment (CI/CD):**
   - **GitHub Actions** handles automated testing, linting, and Docker image building.
   - On pushes to the `main` branch, images are tagged and pushed to a container registry (e.g., Docker Hub, AWS ECR).

2. **Kubernetes Orchestration:**
   - The platform will be deployed to a managed Kubernetes cluster (like EKS, GKE, or AKS).
   - Each microservice (Frontend, API Gateway, Real-Time Service, AI Bot Proxy) runs in its own isolated pod(s), allowing independent scaling.
   - The Real-Time Service utilizes sticky sessions or an external Redis pub/sub mechanism to scale horizontally while maintaining active WebSocket connections.

3. **Database Management:**
   - Managed PostgreSQL (e.g., AWS RDS or Supabase) ensures high availability and automated backups.

## 🗺️ 60-Day Full-Stack Gaming Platform Roadmap

This project is built following a rigorous 60-day learning and development plan. Below is the phase-by-phase breakdown of the curriculum and deliverables.

### 🛠️ Technology Stack & Rationale

| Technology | Role | Rationale |
| :--- | :--- | :--- |
| **Next.js 14** | Framework | Industry standard React framework. SSR, routing, API routes in one. |
| **Supabase** | Database + Auth + Realtime | PostgreSQL + Google Auth + future multiplayer — all free tier. |
| **Tailwind CSS** | Styling | AI handles styling. You need to read and modify it. |
| **Zustand** | State Management | Simpler than Redux, better than Context for this scale. |
| **Vercel** | Deployment | Zero-config deploys for Next.js. Free tier covers you. |
| **GitHub Actions** | CI/CD | Industry standard. Every company uses this or similar. |
| **Sentry** | Error Monitoring | Know about bugs before users tell you. Free tier. |
| **Groq API** | AI Chatbot | Free Llama 3.1. Fast, no credit card. Real LLM API experience. |
| **Jest** | Testing | Proves your game logic works. Required for CI pipeline. |
| **Zod** | Validation | Schema validation for all API inputs. Security + DX. |

### Phase 1: 🏗️ Foundation & Setup (June 2–8)
* **Deliverable:** *Next.js app live on Vercel with clean folder structure*

<details>
<summary>📅 <b>Day 1 (Mon, June 2): Dev Environment + Project Bootstrap</b></summary>

* **Goal:** Next.js 14 app running locally AND deployed on Vercel by end of day
* **Key Concept:** *What is SSR vs CSR vs SSG? Why does Next.js exist over plain React?*
* **Estimated Time:** 1h setup · 2h folder structure · 1h Git+Vercel · 30min notes
* **Tasks Checklist:**
  - [ ] Install Node.js 20 LTS, VS Code extensions: ESLint, Prettier, Tailwind IntelliSense
  - [ ] Bootstrap: npx create-next-app@latest — choose App Router, Tailwind, ESLint
  - [ ] Spend 30 min understanding the folder structure: app/, public/, components/, lib/
  - [ ] Initialize GitHub repo, push first commit with a proper commit message
  - [ ] Connect to Vercel — every push to main auto-deploys. Understand why this matters.
* **Recommended Resource:** [Next.js 14 Full Course — Codevolution (Ep 1–3)](https://www.youtube.com/playlist?list=PLC3y8-rFHvwjOKd6gdf4iez1cnrFikezh)

</details>

<details>
<summary>📅 <b>Day 2 (Tue, June 3): Next.js App Router Deep Dive</b></summary>

* **Goal:** Understand routing, layouts, and when to use Server vs Client components
* **Key Concept:** *Why use Server Components? What's the performance benefit vs traditional React?*
* **Estimated Time:** 3h learning · 1.5h implementation · 30min notes
* **Tasks Checklist:**
  - [ ] Understand file-based routing: how app/page.js becomes a URL
  - [ ] Create placeholder routes: /games, /games/tictactoe, /games/sudoku
  - [ ] Understand layout.js — root layout with a shared navbar shell
  - [ ] Read: difference between Server Components (default) and 'use client' components
  - [ ] Build a basic Navbar component — structure only, no styling yet
* **Recommended Resource:** [Next.js 14 Full Course — Codevolution (Ep 4–8)](https://www.youtube.com/playlist?list=PLC3y8-rFHvwjOKd6gdf4iez1cnrFikezh)

</details>

<details>
<summary>📅 <b>Day 3 (Wed, June 4): Tailwind CSS Basics</b></summary>

* **Goal:** Understand Tailwind well enough to read and modify AI-generated code
* **Key Concept:** *What is mobile-first design? Why does Tailwind enforce it with responsive prefixes?*
* **Estimated Time:** 1.5h learning · 2.5h implementation · 30min notes
* **Tasks Checklist:**
  - [ ] Understand utility-first CSS — why no custom class names
  - [ ] Learn key classes: flex, grid, p-, m-, text-, bg-, rounded, shadow, gap-
  - [ ] Understand responsive prefixes: sm:, md:, lg: — mobile-first by default
  - [ ] AI styles the navbar — you modify each class and understand what it does
  - [ ] Create homepage layout: hero section + placeholder game cards
* **Recommended Resource:** [Tailwind CSS Full Course — The Net Ninja](https://www.youtube.com/playlist?list=PL4cUxeGkcC9gpXORlEHjc5bgnIi5HVfp9)

</details>

<details>
<summary>📅 <b>Day 4 (Thu, June 5): Next.js API Routes</b></summary>

* **Goal:** Understand how server-side API routes work inside a Next.js app
* **Key Concept:** *What's the difference between a Server Action and an API Route? When do you use each?*
* **Estimated Time:** 2h learning · 2h implementation · 30min notes
* **Tasks Checklist:**
  - [ ] Understand what API routes are — app/api/route.js pattern
  - [ ] Create GET /api/health returning { status: 'ok', timestamp: Date.now() }
  - [ ] Understand HTTP methods: GET, POST, PUT, DELETE and when each is appropriate
  - [ ] Understand the Request/Response objects in Next.js Route Handlers
  - [ ] Test your routes with Thunder Client (VS Code extension — free Postman)
* **Recommended Resource:** [Next.js Route Handlers — Codevolution (Ep 13–15)](https://www.youtube.com/playlist?list=PLC3y8-rFHvwjOKd6gdf4iez1cnrFikezh)

</details>

<details>
<summary>📅 <b>Day 5 (Fri, June 6): Supabase Setup</b></summary>

* **Goal:** Supabase project created, connected to Next.js via environment variables
* **Key Concept:** *What is a Backend-as-a-Service (BaaS)? How is PostgreSQL different from MongoDB?*
* **Estimated Time:** 2h learning · 2h setup · 30min notes
* **Tasks Checklist:**
  - [ ] Create Supabase account and new project
  - [ ] Understand what Supabase gives you: PostgreSQL + Auth + Realtime + Storage
  - [ ] Install @supabase/supabase-js and @supabase/ssr in your project
  - [ ] Set up .env.local with NEXT_PUBLIC_SUPABASE_URL and ANON_KEY
  - [ ] CRITICAL: understand why service_role key must NEVER go in frontend code
* **Recommended Resource:** [Supabase Crash Course — Traversy Media](https://www.youtube.com/watch?v=zBZgdTb-dns)

</details>

<details>
<summary>📅 <b>Day 6 (Sat, June 7): Database Schema Design</b></summary>

* **Goal:** Design and create ALL tables for the entire app — done once, done right
* **Key Concept:** *What is database normalization? Can you explain 1NF, 2NF in simple terms?*
* **Estimated Time:** 2h design on paper · 2h Supabase setup · 30min notes
* **Tasks Checklist:**
  - [ ] Understand database normalization: avoid repeating data across tables
  - [ ] Design tables: profiles, game_sessions, leaderboard_cache
  - [ ] Create tables in Supabase dashboard with correct data types and constraints
  - [ ] Understand primary keys, foreign keys, and relationships between tables
  - [ ] Understand indexes: why add them and when (on columns you filter/sort by)
* **Recommended Resource:** [Database Design for Beginners — Lucid Software](https://www.youtube.com/watch?v=ztHopE5Wnpc)

</details>

<details>
<summary>📅 <b>Day 7 (Sun, June 8): Review + First LinkedIn Post</b></summary>

* **Goal:** Clean GitHub history, first public update, concepts solid
* **Key Concept:** *Can you justify every tech stack choice to an interviewer?*
* **Estimated Time:** 2h review · 1h cleanup · 1h LinkedIn · 30min notes
* **Tasks Checklist:**
  - [ ] Review Week 1 — can you explain why each technology exists without notes?
  - [ ] Clean code: proper folder structure, README updated with project description
  - [ ] Compile Notion notes: SSR/CSR, App Router, Supabase, key interview questions
  - [ ] Post LinkedIn: 'Started building a full-stack game platform. Here's my tech stack and why I chose each piece...' (explain decisions, not just list them)
  - [ ] Buffer: fix any setup issues that blocked you this week
* **Recommended Resource:** [How to Write Dev LinkedIn Posts — Hrishikesh Kale](https://www.youtube.com/watch?v=lv7WkfTHyg0)

</details>

### Phase 2: 🔐 Auth & Database (June 9–15)
* **Deliverable:** *Google Sign-In working, user profile in DB, Sentry monitoring active*

<details>
<summary>📅 <b>Day 8 (Mon, June 9): OAuth 2.0 Theory</b></summary>

* **Goal:** Understand the OAuth flow deeply before touching a single line of auth code
* **Key Concept:** *Draw the OAuth 2.0 Authorization Code Flow on a whiteboard. This is a common interview question.*
* **Estimated Time:** 2h theory · 1.5h Google Cloud setup · 1h Supabase config
* **Tasks Checklist:**
  - [ ] Watch: How OAuth 2.0 Authorization Code Flow works (Fireship)
  - [ ] Understand: Access tokens vs Refresh tokens vs Session cookies — when each is used
  - [ ] Enable Google provider in Supabase Auth dashboard settings
  - [ ] Set up Google Cloud Console project, create OAuth 2.0 credentials
  - [ ] Understand redirect URIs: why they must be whitelisted and what happens if not
* **Recommended Resource:** [OAuth 2.0 Explained — Fireship](https://www.youtube.com/watch?v=ZV5yTm4pT8g)

</details>

<details>
<summary>📅 <b>Day 9 (Tue, June 10): Implement Google Sign-In</b></summary>

* **Goal:** User clicks 'Sign in with Google', authenticates, and is redirected back
* **Key Concept:** *Why store auth tokens in cookies vs localStorage? Which is safer and why?*
* **Estimated Time:** 1h reading docs · 3h implementation · 30min testing
* **Tasks Checklist:**
  - [ ] Create Supabase client utilities for both server and browser use
  - [ ] Build Sign-In page with Google button (use Supabase signInWithOAuth)
  - [ ] Implement auth callback route: app/auth/callback/route.js
  - [ ] Handle auth errors: expired token, user cancels, popup blocked
  - [ ] Test: sign in, then check Supabase Auth dashboard to see user created
* **Recommended Resource:** [Next.js + Supabase Auth — Official Supabase Docs (SSR guide)](https://supabase.com/docs/guides/auth/server-side/nextjs)

</details>

<details>
<summary>📅 <b>Day 10 (Wed, June 11): Protected Routes & Middleware</b></summary>

* **Goal:** Unauthenticated users cannot access /games/* — redirected to sign-in
* **Key Concept:** *Why is server-side auth verification safer than client-only checks? What can an attacker do if only the client checks?*
* **Estimated Time:** 1.5h theory · 2.5h implementation · 30min testing
* **Tasks Checklist:**
  - [ ] Understand Next.js Middleware: runs before every request, on the edge
  - [ ] Write middleware.js to check session and redirect if not authenticated
  - [ ] Understand why server-side auth checks are safer than client-side checks
  - [ ] Protect all /games/* routes — only signed-in users can access
  - [ ] Edge case: what happens when the token expires while a user is mid-game?
* **Recommended Resource:** [Next.js Middleware — Codevolution](https://www.youtube.com/watch?v=GvNPJMbG6Kw)

</details>

<details>
<summary>📅 <b>Day 11 (Thu, June 12): User Profiles in Database</b></summary>

* **Goal:** Every signed-in user has a profile row created automatically in DB
* **Key Concept:** *What is Row Level Security? How does it compare to checking user ID in your API route?*
* **Estimated Time:** 2h learning · 2h implementation · 30min notes
* **Tasks Checklist:**
  - [ ] Create a Supabase trigger: auto-insert into profiles on new auth user signup
  - [ ] Understand database triggers — when and why they're useful
  - [ ] Fetch user profile server-side and display name/avatar in navbar
  - [ ] Implement sign-out with redirect back to home page
  - [ ] Enable Row Level Security on profiles: users can only read their own row
* **Recommended Resource:** [Supabase RLS Tutorial — Jon Meyers](https://www.youtube.com/watch?v=Ow_Uzedfohk)

</details>

<details>
<summary>📅 <b>Day 12 (Fri, June 13): Auth UI & Error Handling</b></summary>

* **Goal:** Polished auth flow with loading states and clear, user-friendly error messages
* **Key Concept:** *What is a React Error Boundary? When would you use one vs try/catch?*
* **Estimated Time:** 1h learning · 3h implementation · 30min testing
* **Tasks Checklist:**
  - [ ] Add loading spinner during sign-in — don't leave users with a frozen screen
  - [ ] Handle auth errors: display human-readable messages, never raw error objects
  - [ ] Add skeleton loader for navbar while profile data is loading
  - [ ] Test edge cases: no internet, popup blocked, account already linked to another email
  - [ ] Rule: never show raw error stack traces to users — it's both bad UX and a security issue
* **Recommended Resource:** [Error Handling Patterns in React — Jack Herrington](https://www.youtube.com/watch?v=0qEHH4h3RNo)

</details>

<details>
<summary>📅 <b>Day 13 (Sat, June 14): Sentry Error Monitoring</b></summary>

* **Goal:** All frontend and backend errors automatically captured in Sentry dashboard
* **Key Concept:** *What is observability? Explain the difference between logging, monitoring, and alerting.*
* **Estimated Time:** 1.5h setup · 2h integration · 30min testing
* **Tasks Checklist:**
  - [ ] Create free Sentry account, create a new Next.js project
  - [ ] Install @sentry/nextjs and run the setup wizard (it auto-configures Next.js)
  - [ ] Understand what Sentry captures: errors, stack traces, user context, breadcrumbs
  - [ ] Test it: throw a deliberate error in an API route, watch it appear in Sentry
  - [ ] Set up email alerts for new errors — you know about issues before users report them
* **Recommended Resource:** [Sentry for Next.js — Official Sentry Docs](https://docs.sentry.io/platforms/javascript/guides/nextjs/)

</details>

<details>
<summary>📅 <b>Day 14 (Sun, June 15): Review + LinkedIn Post</b></summary>

* **Goal:** Auth solid, monitoring live, ready to build games
* **Key Concept:** *Can you whiteboard the entire auth flow end-to-end in 5 minutes?*
* **Estimated Time:** 2h review · 1h LinkedIn · 1h buffer
* **Tasks Checklist:**
  - [ ] Walk the entire auth flow without looking at code — can you explain every step?
  - [ ] Update README: add auth setup instructions and architecture notes
  - [ ] Notion update: OAuth flow diagram, RLS explanation, middleware concept
  - [ ] Post LinkedIn: 'Built Google OAuth from scratch. Here's what I learned about the OAuth flow and why cookies > localStorage for auth...' Include a diagram.
  - [ ] Ask one friend to test signing in — watch what confuses them
* **Recommended Resource:** [Review your code like an interviewer would — read it fresh]()

</details>

### Phase 3: ❌⭕ Tic-Tac-Toe (June 16–22)
* **Deliverable:** *Fully playable Tic-Tac-Toe with DB history and working leaderboard*

<details>
<summary>📅 <b>Day 15 (Mon, June 16): Game Logic — Pure JavaScript</b></summary>

* **Goal:** Write Tic-Tac-Toe logic as pure functions with zero UI — in a plain .js file
* **Key Concept:** *What is separation of concerns? Why does separating logic from UI make code more testable?*
* **Estimated Time:** 1h watching · 3h implementation · 30min console testing
* **Tasks Checklist:**
  - [ ] Create lib/tictactoe.js with: initBoard(), makeMove(), checkWinner(), isBoardFull()
  - [ ] Key principle: game logic separated from UI — this is why you can test it
  - [ ] Write the win detection: check all 8 winning lines (3 rows, 3 cols, 2 diagonals)
  - [ ] Test every function in browser console — does it detect all win conditions?
  - [ ] Understand immutability: return new board state instead of mutating the old one
* **Recommended Resource:** [Build Tic-Tac-Toe in JavaScript — Web Dev Simplified](https://www.youtube.com/watch?v=Y-GkMjUZsmM)

</details>

<details>
<summary>📅 <b>Day 16 (Tue, June 17): React Game Component</b></summary>

* **Goal:** Tic-Tac-Toe is playable in the browser — two players, one keyboard
* **Key Concept:** *Explain the React rendering cycle. What triggers a re-render? What doesn't?*
* **Estimated Time:** 30min reading · 3.5h implementation · 30min polish
* **Tasks Checklist:**
  - [ ] Build Board and Cell React components — use your pure logic functions
  - [ ] Use useState to track: board state, current player, game status
  - [ ] Wire logic to React events: clicking a cell calls makeMove()
  - [ ] Show win/draw message with the winner's name
  - [ ] Add restart button that resets to initial state
* **Recommended Resource:** [Official React Tic-Tac-Toe Tutorial — React.dev](https://react.dev/learn/tutorial-tic-tac-toe)

</details>

<details>
<summary>📅 <b>Day 17 (Wed, June 18): Zustand State Management</b></summary>

* **Goal:** Understand why global state exists and move game state to Zustand
* **Key Concept:** *What is prop drilling? When should you reach for global state vs local component state?*
* **Estimated Time:** 1.5h theory · 2.5h implementation · 30min notes
* **Tasks Checklist:**
  - [ ] Understand the problem first: what is prop drilling? When does it hurt?
  - [ ] Install Zustand, create useGameStore with game state and actions
  - [ ] Migrate game state from local useState into the Zustand store
  - [ ] Understand when NOT to use global state — not everything belongs in Zustand
  - [ ] Compare: Zustand vs Context API vs Redux — know the tradeoffs
* **Recommended Resource:** [Zustand Tutorial — Codevolution](https://www.youtube.com/watch?v=jLcF0Az1nx8)

</details>

<details>
<summary>📅 <b>Day 18 (Thu, June 19): Save Games to Database</b></summary>

* **Goal:** Every completed game is persisted to Supabase with full game data
* **Key Concept:** *What is the JavaScript Event Loop? How does async/await work under the hood?*
* **Estimated Time:** 1h async theory · 3h implementation · 30min testing
* **Tasks Checklist:**
  - [ ] Create API route: POST /api/games — saves a completed game session
  - [ ] Understand async/await — why we need it, how it works under the hood
  - [ ] Call the API when game ends (win or draw) via Zustand action
  - [ ] Save: winner_id, loser_id, result, duration_seconds, game_type
  - [ ] Understand optimistic updates: update UI instantly, confirm from server
* **Recommended Resource:** [Async/Await in JavaScript — Fireship](https://www.youtube.com/watch?v=vn3tm0quoqE)

</details>

<details>
<summary>📅 <b>Day 19 (Fri, June 20): Game History Page</b></summary>

* **Goal:** User can view all their past Tic-Tac-Toe games with results
* **Key Concept:** *When to fetch data in a Server Component vs useEffect? What's the rendering difference?*
* **Estimated Time:** 1h theory · 3h implementation · 30min polish
* **Tasks Checklist:**
  - [ ] Create /profile/history page — use a Server Component for data fetching
  - [ ] Fetch game history from Supabase, sorted by date descending
  - [ ] Display: date, result (Win/Loss/Draw), opponent name, duration
  - [ ] Understand why a Server Component is better than useEffect for this
  - [ ] Limit to last 20 games — add 'Load more' button for pagination
* **Recommended Resource:** [Data Fetching in Next.js — Codevolution (Ep 19–22)](https://www.youtube.com/playlist?list=PLC3y8-rFHvwjOKd6gdf4iez1cnrFikezh)

</details>

<details>
<summary>📅 <b>Day 20 (Sat, June 21): Leaderboard</b></summary>

* **Goal:** Global leaderboard with real user data — wins, games played, win rate
* **Key Concept:** *What is database indexing? Would you add an index to the column this leaderboard sorts by?*
* **Estimated Time:** 1h SQL learning · 3h implementation · 30min notes
* **Tasks Checklist:**
  - [ ] Write SQL: SELECT user, COUNT wins, total games, win_rate GROUP BY user ORDER BY wins DESC
  - [ ] Understand SQL: GROUP BY, COUNT, CASE WHEN, ORDER BY, LIMIT
  - [ ] Create /leaderboard page — server-side rendered, no client loading state needed
  - [ ] Show: rank #, avatar, username, wins, total games, win rate %
  - [ ] Understand: leaderboard should be cached (revalidate every 60s), not fetched live each visit
* **Recommended Resource:** [SQL for Beginners — freeCodeCamp](https://www.youtube.com/watch?v=HXV3zeQKqGY)

</details>

<details>
<summary>📅 <b>Day 21 (Sun, June 22): Mobile Responsive + LinkedIn Post</b></summary>

* **Goal:** Tic-Tac-Toe works on mobile — first complete feature shipped
* **Key Concept:** *Can you explain your leaderboard SQL query step by step to an interviewer?*
* **Estimated Time:** 2h mobile fixes · 1h README · 1h LinkedIn · 30min buffer
* **Tasks Checklist:**
  - [ ] Test in Chrome DevTools device mode: iPhone SE, iPhone 14, Android
  - [ ] Fix: cell touch targets too small, font too large, layout breaks on narrow screens
  - [ ] Update README with screenshots of the game and leaderboard
  - [ ] Notion update: async/await, SQL aggregations, Zustand, Supabase CRUD
  - [ ] Post LinkedIn: 'Shipped Tic-Tac-Toe with database, leaderboard, and game history. Here's what I learned about SQL aggregation and React state...'
* **Recommended Resource:** [Responsive Design with Tailwind — Official Tailwind Docs](https://tailwindcss.com/docs/responsive-design)

</details>

### Phase 4: 🔢 Sudoku (June 23 – July 5)
* **Deliverable:** *Full Sudoku game: generator, solver, timer, DB history, leaderboard*

<details>
<summary>📅 <b>Day 22 (Mon, June 23): Backtracking Algorithm</b></summary>

* **Goal:** Understand backtracking deeply — this is a real CS concept interviewers love
* **Key Concept:** *Explain backtracking. What is the time complexity of a brute-force Sudoku solver?*
* **Estimated Time:** 2h learning · 2h practice on N-Queens · 30min notes
* **Tasks Checklist:**
  - [ ] Understand recursion first: implement factorial and fibonacci without looking it up
  - [ ] Watch: What is backtracking? Why is it 'smart brute force'?
  - [ ] Implement a simple N-Queens problem with backtracking to warm up
  - [ ] Write notes: what types of problems use backtracking? What's the pattern?
  - [ ] Understand time complexity: why Sudoku solver is O(9^m) where m = empty cells
* **Recommended Resource:** [Backtracking Explained — Reducible](https://www.youtube.com/watch?v=A80YzvNwqXA)

</details>

<details>
<summary>📅 <b>Day 23 (Tue, June 24): Sudoku Solver</b></summary>

* **Goal:** A backtracking Sudoku solver that can crack any valid puzzle
* **Key Concept:** *LeetCode #37: Sudoku Solver. Walk through your solution line by line.*
* **Estimated Time:** 1h theory · 3h implementation · 30min stress testing
* **Tasks Checklist:**
  - [ ] Understand Sudoku constraints: each number 1-9 must appear once per row, column, and 3x3 box
  - [ ] Write isValid(board, row, col, num) — checks all three constraints
  - [ ] Write solveSudoku(board) — backtracking recursion that fills empty cells
  - [ ] Test with a hard Sudoku from the internet — does it solve in under 1 second?
  - [ ] This is LeetCode #37 — a real interview problem. Understand it fully.
* **Recommended Resource:** [Sudoku Solver — NeetCode](https://www.youtube.com/watch?v=eqUwSA0xI-s)

</details>

<details>
<summary>📅 <b>Day 24 (Wed, June 25): Sudoku Generator</b></summary>

* **Goal:** Generate unique, valid Sudoku puzzles with exactly one solution
* **Key Concept:** *Why must a valid Sudoku puzzle have exactly one solution? How do you verify it programmatically?*
* **Estimated Time:** 1h theory · 3.5h implementation · 30min testing
* **Tasks Checklist:**
  - [ ] Generate a complete valid board: fill diagonal 3x3 boxes first, then use solver
  - [ ] Create puzzle: remove cells from complete board one by one
  - [ ] Verify uniqueness after each removal: solve it — is there still exactly one solution?
  - [ ] Stop when target empty cells reached (easy/medium/hard thresholds)
  - [ ] Store puzzles as 81-character strings: '53..7....6..195....' (. = empty)
* **Recommended Resource:** [Sudoku Generator in JavaScript — Tech With Tim](https://www.youtube.com/watch?v=G_UYXzGuqvM)

</details>

<details>
<summary>📅 <b>Day 25 (Thu, June 26): Difficulty Levels</b></summary>

* **Goal:** Easy, Medium, Hard puzzles with appropriate challenge per level
* **Key Concept:** *How would you pre-generate and cache 1000 puzzles? Where would you store them?*
* **Estimated Time:** 1h research · 3h implementation · 30min testing
* **Tasks Checklist:**
  - [ ] Easy: remove 30–35 cells | Medium: 40–45 | Hard: 50–55
  - [ ] Add difficulty selector on the game start screen
  - [ ] Important insight: more removed cells doesn't always mean harder — location matters
  - [ ] Optional: pre-generate 20 puzzles per difficulty on startup, cache them in DB
  - [ ] Add difficulty badge shown during gameplay so user knows what they're solving
* **Recommended Resource:** [Sudoku Difficulty Levels — Wikipedia (read the 'Variants' section)](https://en.wikipedia.org/wiki/Sudoku_solving_algorithms)

</details>

<details>
<summary>📅 <b>Day 26 (Fri, June 27): Sudoku Grid UI</b></summary>

* **Goal:** 9×9 Sudoku board that looks correct — thick borders between 3×3 boxes
* **Key Concept:** *CSS Grid vs Flexbox — what's each best for? Which did you use for the Sudoku board and why?*
* **Estimated Time:** 30min planning · 4h UI implementation
* **Tasks Checklist:**
  - [ ] Build the 9×9 grid as a CSS Grid component — 9 columns, 9 rows
  - [ ] Apply thick borders every 3 cells to visually separate the 3×3 boxes
  - [ ] Show given (original) numbers in a different color — they're not editable
  - [ ] Highlight: selected cell, same row, same column, same box (like real Sudoku apps)
  - [ ] Handle: clicking a given cell should NOT allow editing
* **Recommended Resource:** [CSS Grid Layout — Kevin Powell](https://www.youtube.com/watch?v=rg7Fvvl3taU)

</details>

<details>
<summary>📅 <b>Day 27 (Sat, June 28): Input, Validation & Number Pad</b></summary>

* **Goal:** User can input numbers via keyboard and mobile number pad with real-time validation
* **Key Concept:** *How do you handle keyboard accessibility in web apps? What is focus management?*
* **Estimated Time:** 4h implementation · 30min mobile testing · 30min notes
* **Tasks Checklist:**
  - [ ] Keyboard: 1–9 fills selected cell, Delete/Backspace clears it, Arrow keys navigate
  - [ ] Mobile: build a number pad (buttons 1–9 + erase) below the grid
  - [ ] Real-time validation: highlight invalid cells in red as user types
  - [ ] Mistake counter: track errors, warn at 3 mistakes, game-over option at 5
  - [ ] Hint button: reveal one correct cell — limit 3 hints per game
* **Recommended Resource:** [Keyboard Events in React — Web Dev Simplified](https://www.youtube.com/watch?v=1GRgFfAe6K8)

</details>

<details>
<summary>📅 <b>Day 28 (Sun, June 29): Buffer + LinkedIn Post</b></summary>

* **Goal:** Sudoku UI complete, share progress, catch up on anything behind
* **Key Concept:** *Can you explain your backtracking Sudoku solver to someone non-technical?*
* **Estimated Time:** 1.5h LinkedIn · 1.5h buffer · 1h review · 30min planning
* **Tasks Checklist:**
  - [ ] Review Days 22–27: fix any rough edges in the Sudoku UI
  - [ ] Post LinkedIn: 'Implemented a Sudoku generator from scratch using backtracking recursion. Here's a visual explanation of how it works...' Include code snippet.
  - [ ] Notion update: backtracking, recursion, CSS Grid, time complexity
  - [ ] Buffer: if anything is behind schedule, this is the day to catch up
  - [ ] Plan the next 7 days: what's the hardest part ahead?
* **Recommended Resource:** [How to Post Technical Content on LinkedIn](https://www.youtube.com/watch?v=Qid0vfMwEXU)

</details>

<details>
<summary>📅 <b>Day 29 (Mon, June 30): Timer, Auto-Save & Pause</b></summary>

* **Goal:** Game tracks time accurately and saves progress automatically
* **Key Concept:** *What is a memory leak in React? Give two specific examples of how they happen.*
* **Estimated Time:** 1h theory · 3.5h implementation · 30min testing
* **Tasks Checklist:**
  - [ ] Implement game timer using setInterval inside useEffect
  - [ ] CRITICAL: clear interval on component unmount — or you have a memory leak
  - [ ] Pause timer when browser tab is not visible (Page Visibility API)
  - [ ] Auto-save game state to Supabase every 30 seconds
  - [ ] Resume: when user returns to /games/sudoku, load their in-progress game
* **Recommended Resource:** [useEffect & Timers in React — Jack Herrington](https://www.youtube.com/watch?v=QQYeipc_cik)

</details>

<details>
<summary>📅 <b>Day 30 (Tue, July 1): Save Completed Games</b></summary>

* **Goal:** Finished games are stored with all stats for history and leaderboard
* **Key Concept:** *How do you design a schema that handles both real-time saves and completed game analytics?*
* **Estimated Time:** 30min design · 3.5h implementation · 30min testing
* **Tasks Checklist:**
  - [ ] On game complete: save puzzle_string, solution, time_taken, difficulty, mistakes, hints_used
  - [ ] Mark auto-saves as status='in_progress', on win update to status='completed'
  - [ ] Delete in-progress save on game completion (avoid orphan records)
  - [ ] Game complete screen: show time, mistakes, compare to your personal best
  - [ ] Think: what data would you want for analytics if 10,000 users played?
* **Recommended Resource:** [Supabase CRUD Operations — Official Supabase Docs](https://supabase.com/docs/guides/database/tables)

</details>

<details>
<summary>📅 <b>Day 31 (Wed, July 2): Sudoku History & Leaderboard</b></summary>

* **Goal:** Sudoku leaderboard shows fastest times per difficulty, with personal bests
* **Key Concept:** *What is a SQL window function? How does RANK() differ from ROW_NUMBER()?*
* **Estimated Time:** 1h SQL learning · 3h implementation · 30min testing
* **Tasks Checklist:**
  - [ ] Merge Sudoku into game history page — tab switcher between TTT and Sudoku
  - [ ] Sudoku leaderboard: ranked by time_taken, filterable by difficulty
  - [ ] Profile page: show personal best for each difficulty
  - [ ] Understand: why leaderboard must be filtered by difficulty (fairness)
  - [ ] Learn SQL RANK() window function — use it for leaderboard ranking
* **Recommended Resource:** [SQL Window Functions — Joey Blue](https://www.youtube.com/watch?v=Ww71knvhQ-s)

</details>

<details>
<summary>📅 <b>Day 32 (Thu, July 3): Unified Dashboard</b></summary>

* **Goal:** Home screen shows both games with user stats and resume functionality
* **Key Concept:** *What is a skeleton screen and why is it better UX than a loading spinner?*
* **Estimated Time:** 30min planning · 4h implementation
* **Tasks Checklist:**
  - [ ] Build /games hub: game selection cards for TTT and Sudoku
  - [ ] Show user stats on home: total games, wins, best Sudoku time
  - [ ] Show 'Continue game' card if user has an in-progress Sudoku
  - [ ] Add skeleton loaders for stats (not spinners — know the difference)
  - [ ] Make it mobile-first — test on small screen first, then scale up
* **Recommended Resource:** [Skeleton Screen UI Pattern — Google Web Dev](https://www.youtube.com/watch?v=0X4jGwzqMgk)

</details>

<details>
<summary>📅 <b>Day 33 (Fri, July 4): React Performance</b></summary>

* **Goal:** Understand and fix unnecessary re-renders in the Sudoku board
* **Key Concept:** *What is memoization? Difference between useMemo and useCallback? When is React.memo overkill?*
* **Estimated Time:** 2h learning · 2h profiling and optimization · 30min notes
* **Tasks Checklist:**
  - [ ] Open React DevTools Profiler — record a few cell clicks, see what re-renders
  - [ ] Understand: when does React re-render? (state change, parent re-render, context change)
  - [ ] Apply useMemo to the Sudoku generator (expensive — don't rerun on every render)
  - [ ] Apply useCallback to event handlers passed to child components
  - [ ] Apply React.memo() to the Cell component — measure the difference
* **Recommended Resource:** [React Performance Deep Dive — Web Dev Simplified](https://www.youtube.com/watch?v=TIF3-K2VgKY)

</details>

<details>
<summary>📅 <b>Day 34 (Sat, July 5): Unit Testing Game Logic</b></summary>

* **Goal:** Core game logic has Jest tests — confidence that refactoring won't break things
* **Key Concept:** *What is TDD? What's the difference between unit, integration, and end-to-end tests?*
* **Estimated Time:** 1.5h learning · 3h writing tests · 30min CI integration
* **Tasks Checklist:**
  - [ ] Install and configure Jest for Next.js (use jest.config.js + babel transform)
  - [ ] Write tests for TTT: checkWinner() catches all 8 win conditions and draws
  - [ ] Write tests for Sudoku: isValid(), solveSudoku() returns correct solution
  - [ ] Write test for generator: every generated puzzle has exactly one solution
  - [ ] Add Jest to GitHub Actions CI — tests must pass before merging to main
* **Recommended Resource:** [Jest Crash Course — Traversy Media](https://www.youtube.com/watch?v=7r4xVDI2vho)

</details>

### Phase 5: ⚙️ CI/CD & DevOps (July 6–12)
* **Deliverable:** *Automated CI/CD pipeline, branch protection, env management, RLS policies*

<details>
<summary>📅 <b>Day 35 (Sun, July 6): CI/CD Concepts + LinkedIn Post</b></summary>

* **Goal:** Understand what CI/CD is conceptually before writing a single YAML file
* **Key Concept:** *Explain the difference between Continuous Integration, Continuous Delivery, and Continuous Deployment*
* **Estimated Time:** 2h learning · 1h LinkedIn · 1h buffer · 30min notes
* **Tasks Checklist:**
  - [ ] Understand the problem CI/CD solves: manual deploys = human error at scale
  - [ ] Learn: pipeline → build → artifact → deploy. What each word means.
  - [ ] Distinguish: CI (every push gets tested) vs CD (every green push gets deployed)
  - [ ] Look at your Vercel dashboard — you already have basic CD running! Understand it.
  - [ ] Post LinkedIn: 'Shipped Sudoku! Here's how I built the generator algorithm with backtracking...'
* **Recommended Resource:** [CI/CD in 100 Seconds — Fireship](https://www.youtube.com/watch?v=scEDHsr3APg)

</details>

<details>
<summary>📅 <b>Day 36 (Mon, July 7): GitHub Actions CI Pipeline</b></summary>

* **Goal:** Every pull request automatically runs linting and tests — no broken code merges
* **Key Concept:** *What is a GitHub Actions runner? What's the difference between a job and a step in a workflow?*
* **Estimated Time:** 2h learning · 2.5h implementation · 30min testing
* **Tasks Checklist:**
  - [ ] Understand GitHub Actions: workflow files, jobs, steps, runners, triggers
  - [ ] Create .github/workflows/ci.yml — triggers on pull_request to main
  - [ ] CI steps: checkout code → install deps → run ESLint → run Jest tests
  - [ ] Make a PR with a deliberate failing test — watch CI fail and block the merge
  - [ ] Set up branch protection rules: require CI to pass before any merge to main
* **Recommended Resource:** [GitHub Actions Tutorial — TechWorld with Nana](https://www.youtube.com/watch?v=R8_veQiYBjI)

</details>

<details>
<summary>📅 <b>Day 37 (Tue, July 8): CD Pipeline + Git Branch Strategy</b></summary>

* **Goal:** Clean Git workflow: feature-branch → PR → CI green → merge → auto-deploy
* **Key Concept:** *Explain trunk-based development. Why do companies like Google prefer it over Git Flow?*
* **Estimated Time:** 1.5h learning · 2.5h setup · 30min testing
* **Tasks Checklist:**
  - [ ] Extend CI workflow: on merge to main, trigger Vercel production deploy
  - [ ] Understand Vercel preview deployments — every PR gets its own URL
  - [ ] Learn Git strategies: Git Flow vs trunk-based development — pros/cons of each
  - [ ] Practice the full workflow: branch → code → PR → CI green → merge → deployed
  - [ ] Add CI status badge to README: shows green/red on your GitHub profile
* **Recommended Resource:** [Git Branching Strategies — ByteByteGo](https://www.youtube.com/watch?v=U_IFGpJDbeU)

</details>

<details>
<summary>📅 <b>Day 38 (Wed, July 9): Environment Management</b></summary>

* **Goal:** Proper separation of dev / staging / production — secrets never in code
* **Key Concept:** *What is the 12-Factor App methodology? How does it handle environment config?*
* **Estimated Time:** 1.5h learning · 3h setup · 30min documentation
* **Tasks Checklist:**
  - [ ] Understand: why separate environments? What goes wrong without them?
  - [ ] Create a separate Supabase project for staging (free to do)
  - [ ] Configure Vercel env vars per environment: Development / Preview / Production
  - [ ] Audit: is .env.local in your .gitignore? Verify nothing sensitive was committed
  - [ ] Add secrets to GitHub Actions via repository secrets settings
* **Recommended Resource:** [Environment Variables Best Practices — Fireship](https://www.youtube.com/watch?v=17UVejOw3zA)

</details>

<details>
<summary>📅 <b>Day 39 (Thu, July 10): Database Migrations</b></summary>

* **Goal:** Every schema change is versioned and reproducible across environments
* **Key Concept:** *What is a database migration? What could go catastrophically wrong with a bad migration on production?*
* **Estimated Time:** 2h learning · 2.5h implementation · 30min notes
* **Tasks Checklist:**
  - [ ] Understand: why can't you just edit tables directly in production?
  - [ ] Learn Supabase CLI: supabase db diff to detect changes, supabase db push to apply
  - [ ] Create a migration: add a column to profiles (e.g., total_games_played)
  - [ ] Understand: rolling migrations (backward compatible) vs destructive migrations
  - [ ] Document: current DB schema in the README — a new developer should understand it
* **Recommended Resource:** [Supabase CLI & Migrations — Official Supabase Docs](https://supabase.com/docs/guides/cli/managing-environments)

</details>

<details>
<summary>📅 <b>Day 40 (Fri, July 11): Row Level Security — Full Audit</b></summary>

* **Goal:** Every Supabase table has RLS policies — no user can read another user's private data
* **Key Concept:** *What is the principle of least privilege? How does Supabase RLS implement it?*
* **Estimated Time:** 2h learning · 2.5h implementation · 30min testing
* **Tasks Checklist:**
  - [ ] List every table — check that RLS is enabled on each one
  - [ ] Write policy: SELECT on game_sessions where auth.uid() = user_id
  - [ ] Write policy: SELECT on leaderboard is allowed for all (public read)
  - [ ] Test RLS: use Supabase JS client as a different user, try to read another user's sessions
  - [ ] Understand: RLS is enforced at the DB level — no API bug can bypass it
* **Recommended Resource:** [Supabase RLS Deep Dive — Official Supabase YouTube](https://www.youtube.com/watch?v=Ow_Uzedfohk)

</details>

<details>
<summary>📅 <b>Day 41 (Sat, July 12): Review + LinkedIn Post</b></summary>

* **Goal:** DevOps layer solid — pipeline working, environments clean, secrets safe
* **Key Concept:** *Walk through your full deployment pipeline as if explaining to an interviewer*
* **Estimated Time:** 1.5h review · 1h LinkedIn · 1.5h buffer · 30min notes
* **Tasks Checklist:**
  - [ ] Walk your CI/CD pipeline from push to deploy — explain each step aloud
  - [ ] Audit: any hardcoded secrets? Any .env values committed? Check git log.
  - [ ] Notion update: CI/CD flow, 12-factor app, migrations, RLS policies
  - [ ] Post LinkedIn: 'Set up CI/CD pipelines with GitHub Actions. Every PR now triggers automated tests and a preview deployment...' Show the workflow file.
  - [ ] Buffer: finish anything incomplete from the week
* **Recommended Resource:** [DevOps for Developers — TechWorld with Nana](https://www.youtube.com/watch?v=0yWAtQ6wYNM)

</details>

### Phase 6: 🤖 AI Chatbot (July 13–19)
* **Deliverable:** *Streaming AI support chatbot powered by Groq (free), rate-limited, context-aware*

<details>
<summary>📅 <b>Day 42 (Sun, July 13): LLM APIs & Groq Setup</b></summary>

* **Goal:** Understand how LLM APIs work and get a free Groq API key working
* **Key Concept:** *What is a context window? What does 'temperature' do in an LLM? When would you set it to 0?*
* **Estimated Time:** 2h learning · 2h API exploration · 30min notes
* **Tasks Checklist:**
  - [ ] Understand: what is a token? What is a context window? What is temperature?
  - [ ] Create Groq account (completely free), get API key — Llama 3.1 is fast and free
  - [ ] Test Groq in Thunder Client: POST to Groq API, send a message, read response
  - [ ] Understand: system prompt (who the AI is) vs user messages vs assistant messages
  - [ ] CRITICAL: always call LLM APIs from your server-side API routes, never from the client
* **Recommended Resource:** [Groq API Quickstart — Official Groq Docs](https://console.groq.com/docs/quickstart)

</details>

<details>
<summary>📅 <b>Day 43 (Mon, July 14): Chatbot UI</b></summary>

* **Goal:** Floating chat button with a clean message interface, works on mobile
* **Key Concept:** *How do you manage a growing list of chat messages in React state efficiently?*
* **Estimated Time:** 4.5h implementation · 30min mobile testing
* **Tasks Checklist:**
  - [ ] Build: floating chat bubble button fixed to bottom-right corner
  - [ ] Build: chat window with message list, input field, and send button
  - [ ] Handle: open/close toggle, messages array in local state
  - [ ] Style: user messages right-aligned, bot messages left-aligned, different colors
  - [ ] Mobile: chat window must not cover the game — position and size it carefully
* **Recommended Resource:** [Build a Chat Interface in React — Web Dev Simplified](https://www.youtube.com/watch?v=tF_ab_SJvtQ)

</details>

<details>
<summary>📅 <b>Day 44 (Tue, July 15): Connect Groq + Streaming Responses</b></summary>

* **Goal:** Bot responds with streaming text — characters appear as they're generated
* **Key Concept:** *What is Server-Sent Events (SSE)? How does HTTP streaming work at a protocol level?*
* **Estimated Time:** 1.5h learning · 3h implementation · 30min testing
* **Tasks Checklist:**
  - [ ] Create API route: POST /api/chat — receives user message, calls Groq
  - [ ] Implement streaming with ReadableStream — send chunks as they arrive from Groq
  - [ ] Display streaming tokens in real-time: update the bot message as chunks arrive
  - [ ] Understand: streaming feels faster even when total time is the same — perceived performance
  - [ ] Handle: API down, rate limit hit, network failure — all need user-facing error states
* **Recommended Resource:** [AI SDK Streaming in Next.js — Vercel AI SDK Docs](https://sdk.vercel.ai/docs/getting-started/nextjs-app-router)

</details>

<details>
<summary>📅 <b>Day 45 (Wed, July 16): Prompt Engineering</b></summary>

* **Goal:** Chatbot knows your app inside out and gives accurate, helpful answers
* **Key Concept:** *What is prompt injection? How could a malicious user try to manipulate your chatbot?*
* **Estimated Time:** 2h prompt engineering · 2.5h testing and refinement
* **Tasks Checklist:**
  - [ ] Write a detailed system prompt: what the app is, what games exist, rules, common issues
  - [ ] Add FAQ content: top 10 questions users might ask, with correct answers
  - [ ] Learn few-shot prompting: give examples of a good question-answer pair in the prompt
  - [ ] Test edge cases: user asks something totally off-topic, user is rude or confusing
  - [ ] Add guardrail instruction: if question isn't about the app, politely redirect
* **Recommended Resource:** [Prompt Engineering Guide — Anthropic](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview)

</details>

<details>
<summary>📅 <b>Day 46 (Thu, July 17): Context from Error Logs</b></summary>

* **Goal:** Chatbot can help users with known bugs and common issues using your error log
* **Key Concept:** *What is RAG? How does it differ from fine-tuning an LLM?*
* **Estimated Time:** 1.5h RAG concepts · 3h implementation · 30min testing
* **Tasks Checklist:**
  - [ ] Create a knowledge base doc: known issues and their resolutions (from Sentry logs)
  - [ ] Include this knowledge base in the chatbot system prompt as context
  - [ ] Test: 'I can't sign in with Google' — does bot give the correct troubleshooting steps?
  - [ ] Design it so knowledge base can be updated in Notion without touching code
  - [ ] Learn what RAG (Retrieval-Augmented Generation) is — this is a simplified version of it
* **Recommended Resource:** [What is RAG? — IBM Technology](https://www.youtube.com/watch?v=T-D1OfcDW1M)

</details>

<details>
<summary>📅 <b>Day 47 (Fri, July 18): Rate Limiting the Chatbot</b></summary>

* **Goal:** Users can't abuse the chatbot — free Groq quota stays safe
* **Key Concept:** *What is the difference between rate limiting and throttling? When would you use each?*
* **Estimated Time:** 1.5h learning · 3h implementation · 30min testing
* **Tasks Checklist:**
  - [ ] Track message count per user per hour in Supabase
  - [ ] Limit: 20 chatbot messages per user per hour
  - [ ] Show user: 'X messages remaining this hour' inside the chat window
  - [ ] Block unauthenticated users from accessing the chatbot entirely
  - [ ] Understand: why rate limiting is non-optional when using a free-tier API
* **Recommended Resource:** [Rate Limiting in Next.js API Routes — Upstash Docs](https://upstash.com/docs/redis/sdks/ratelimit-ts/overview)

</details>

<details>
<summary>📅 <b>Day 48 (Sat, July 19): Review + LinkedIn Post</b></summary>

* **Goal:** Chatbot shipped, rate-limited, context-aware — ready for real users
* **Key Concept:** *How would you scale this chatbot architecture to support 10,000 concurrent users?*
* **Estimated Time:** 1.5h testing · 1h prompt updates · 1h LinkedIn · 1h buffer
* **Tasks Checklist:**
  - [ ] Test 5 real user scenarios: sign-in issue, forgot how to play, leaderboard question
  - [ ] Update system prompt based on where the bot gave wrong or unhelpful answers
  - [ ] Post LinkedIn: 'Built an AI support chatbot using Groq (free Llama 3.1). Here's how prompt engineering and rate limiting work...'
  - [ ] Notion update: LLMs, streaming, RAG, rate limiting
  - [ ] Buffer: any fixes from the week
* **Recommended Resource:** [AI Product Engineering — a16z (YouTube)](https://www.youtube.com/watch?v=wLJGGUHh4ZU)

</details>

### Phase 7: 🛡️ Security & Testing (July 20–26)
* **Deliverable:** *Hardened API, validated inputs, full test coverage on critical paths, a11y compliant*

<details>
<summary>📅 <b>Day 49 (Sun, July 20): Security Fundamentals</b></summary>

* **Goal:** Understand the main web vulnerabilities before writing a line of security code
* **Key Concept:** *Explain XSS. How does React prevent it by default? When can XSS still happen in React apps?*
* **Estimated Time:** 3h learning · 1.5h audit with friend · 30min checklist
* **Tasks Checklist:**
  - [ ] Read OWASP Top 10 — understand what XSS, CSRF, SQL Injection, and IDOR are
  - [ ] Understand: why Supabase parameterized queries prevent SQL injection by default
  - [ ] Coordinate with your security friend: send them your codebase, ask what they'd attack first
  - [ ] Create a security checklist in Notion: go through it for every API route you've built
  - [ ] Read your own code as an attacker: what endpoint could be abused? What data could leak?
* **Recommended Resource:** [Web Security in 100 Seconds — Fireship](https://www.youtube.com/watch?v=t4DKqHFB0s4)

</details>

<details>
<summary>📅 <b>Day 50 (Mon, July 21): Input Validation with Zod</b></summary>

* **Goal:** No API route accepts unvalidated input — every request is schema-checked
* **Key Concept:** *What is the difference between input validation and input sanitization? Why do you need both?*
* **Estimated Time:** 1.5h Zod learning · 3h implementation · 30min testing
* **Tasks Checklist:**
  - [ ] Install Zod — the best TypeScript/JS schema validation library
  - [ ] Create Zod schemas for every POST/PUT API route body
  - [ ] Validate on both client (UX, fast feedback) AND server (security, non-negotiable)
  - [ ] Sanitize: never render user-submitted text as raw HTML (dangerouslySetInnerHTML is banned)
  - [ ] Test: send malformed JSON, wrong types, missing fields — all should return 400 with clear errors
* **Recommended Resource:** [Zod for Input Validation — Matt Pocock (Total TypeScript)](https://www.youtube.com/watch?v=L6BE-U3oy80)

</details>

<details>
<summary>📅 <b>Day 51 (Tue, July 22): API Hardening & Rate Limiting</b></summary>

* **Goal:** All routes protected, key endpoints rate-limited, security headers set
* **Key Concept:** *What is a Content Security Policy (CSP)? What attack does it prevent?*
* **Estimated Time:** 1.5h learning · 3h implementation · 30min testing
* **Tasks Checklist:**
  - [ ] Audit every API route: does it verify auth before doing anything?
  - [ ] Add rate limiting to game-save routes (prevent score farming abuse)
  - [ ] Add security headers in next.config.js: X-Frame-Options, X-Content-Type-Options, CSP
  - [ ] Add request body size limits — prevent large payload attacks on API routes
  - [ ] Understand CORS: your API only accepts requests from your own domain
* **Recommended Resource:** [HTTP Security Headers — Scott Helme](https://www.youtube.com/watch?v=9i8cSVMi0Yk)

</details>

<details>
<summary>📅 <b>Day 52 (Wed, July 23): Integration Tests</b></summary>

* **Goal:** Critical API routes have automated tests that run in CI on every PR
* **Key Concept:** *What's the difference between a test mock and a stub? When do you use each?*
* **Estimated Time:** 1.5h learning · 3h writing tests · 30min CI integration
* **Tasks Checklist:**
  - [ ] Write integration test: POST /api/games with valid data → returns 201
  - [ ] Write integration test: POST /api/games without auth → returns 401
  - [ ] Write integration test: POST /api/games with invalid body → returns 400
  - [ ] Write integration test: GET /api/leaderboard returns ranked array
  - [ ] Add integration tests to CI — they block merges just like unit tests
* **Recommended Resource:** [Testing Next.js API Routes — Josh tried coding](https://www.youtube.com/watch?v=AS79oJ3Fcf0)

</details>

<details>
<summary>📅 <b>Day 53 (Thu, July 24): Accessibility (a11y)</b></summary>

* **Goal:** App works with keyboard navigation and passes basic WCAG AA standards
* **Key Concept:** *What is WCAG? What is the difference between Level A, AA, and AAA compliance?*
* **Estimated Time:** 1.5h learning · 3h fixes · 30min testing
* **Tasks Checklist:**
  - [ ] Install axe DevTools Chrome extension — run audit on every page
  - [ ] Fix: every interactive element has an aria-label (buttons, cells, inputs)
  - [ ] Fix: keyboard navigation works for both games end-to-end (Tab, Enter, Arrow keys)
  - [ ] Fix: color contrast ratios pass WCAG AA (4.5:1 for normal text)
  - [ ] Test: complete an entire Tic-Tac-Toe game using only the keyboard
* **Recommended Resource:** [Web Accessibility in 100 Seconds — Fireship](https://www.youtube.com/watch?v=e2nkq3h1Wood)

</details>

<details>
<summary>📅 <b>Day 54 (Fri, July 25): SEO & Open Graph</b></summary>

* **Goal:** App looks professional when shared on LinkedIn, WhatsApp, or Twitter
* **Key Concept:** *What is the difference between SSR and SSG from an SEO perspective?*
* **Estimated Time:** 1.5h learning · 3h implementation · 30min testing
* **Tasks Checklist:**
  - [ ] Add Next.js Metadata API to every page: title, description
  - [ ] Add Open Graph tags: og:title, og:description, og:image for social sharing
  - [ ] Test with opengraph.xyz — see exactly how each page previews when shared
  - [ ] Add sitemap.xml and robots.txt (Next.js can generate these automatically)
  - [ ] Understand: which pages benefit from SSR vs SSG for SEO purposes?
* **Recommended Resource:** [Next.js SEO & Metadata — Codevolution](https://www.youtube.com/watch?v=iyAzN9oCo44)

</details>

<details>
<summary>📅 <b>Day 55 (Sat, July 26): Lighthouse Audit + LinkedIn Post</b></summary>

* **Goal:** 90+ on all four Lighthouse metrics — production quality confirmed
* **Key Concept:** *What does the Lighthouse Performance score measure? What commonly tanks it?*
* **Estimated Time:** 1h audit · 1.5h fixes · 1h LinkedIn · 1h buffer
* **Tasks Checklist:**
  - [ ] Run Lighthouse audit (Chrome DevTools) on home, game, and leaderboard pages
  - [ ] Target: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+
  - [ ] Fix the biggest Lighthouse issues (usually image optimization, unused JS, contrast)
  - [ ] Post LinkedIn: 'Made my app production-ready: security headers, input validation, accessibility, and 90+ Lighthouse scores...'
  - [ ] Notion update: OWASP, Zod, a11y, SEO, security headers
* **Recommended Resource:** [Lighthouse Performance Optimization — Google Chrome Developers](https://developer.chrome.com/docs/lighthouse/overview/)

</details>

### Phase 8: 🚀 Polish & Launch (July 27–31)
* **Deliverable:** *Live app, launch post on LinkedIn, portfolio-ready GitHub repo*

<details>
<summary>📅 <b>Day 56 (Sun, July 27): Beta Testing with Real Users</b></summary>

* **Goal:** Real users will find bugs in 10 minutes that you missed in 60 days
* **Key Concept:** *What is usability testing? How is it different from QA/functional testing?*
* **Estimated Time:** 1h setup · 2h test sessions · 1h notes · 30min prioritization
* **Tasks Checklist:**
  - [ ] Share with 3–5 friends: specifically ask your security friend to probe it
  - [ ] Observe one person using the app without telling them anything — watch where they get stuck
  - [ ] Collect structured feedback via a Google Form (5 questions max)
  - [ ] Categorize bugs: P0 (breaks everything), P1 (significant issue), P2 (minor)
  - [ ] Write down every confusing UI moment — these are your UX bugs
* **Recommended Resource:** [How to Run a User Test — Nielsen Norman Group](https://www.youtube.com/watch?v=sQ-tVNKhOEY)

</details>

<details>
<summary>📅 <b>Day 57 (Mon, July 28): Critical Bug Fixes</b></summary>

* **Goal:** All P0 and P1 bugs from beta testing are resolved
* **Key Concept:** *How do you prioritize bugs? Explain P0/P1/P2/P3 severity classifications.*
* **Estimated Time:** 5h focused debugging and fixing
* **Tasks Checklist:**
  - [ ] Fix the top 5 most critical issues from friend feedback
  - [ ] Add missing UX polish: empty states, error messages, loading states for all async ops
  - [ ] Final Sentry review: are errors captured correctly? Any unhandled rejections?
  - [ ] Security final review with your friend: any remaining issues to fix?
  - [ ] Regression test: do all existing features still work after your fixes?
* **Recommended Resource:** [Debug Like a Senior Dev — Fireship](https://www.youtube.com/watch?v=l8pe-JSmfLw)

</details>

<details>
<summary>📅 <b>Day 58 (Tue, July 29): README & Documentation</b></summary>

* **Goal:** GitHub README that makes a recruiter or interviewer want to look at your code
* **Key Concept:** *What should a README include to make a strong impression in a job interview?*
* **Estimated Time:** 4.5h documentation · 30min final cleanup
* **Tasks Checklist:**
  - [ ] README must have: project description, tech stack, architecture diagram, feature list, setup guide
  - [ ] Record a 60-second demo GIF (use Loom or ScreenToGif — free)
  - [ ] Add screenshots of: game screen, leaderboard, profile page, mobile view
  - [ ] Write a 'What I learned' section — this is the most important part for interviews
  - [ ] Clean Git history: every commit message should describe what changed and why
* **Recommended Resource:** [How to Write a Great README — GitHub](https://www.youtube.com/watch?v=E6NO0rgFub4)

</details>

<details>
<summary>📅 <b>Day 59 (Wed, July 30): Interview Prep Compilation</b></summary>

* **Goal:** Every architectural decision documented — you can answer why for everything
* **Key Concept:** *Can you whiteboard the entire system architecture in under 5 minutes?*
* **Estimated Time:** 5h documentation, prep, and practice
* **Tasks Checklist:**
  - [ ] Compile all Notion notes into a master 'Project Decisions' doc
  - [ ] For every major decision: write why you made it (interviewers ALWAYS ask this)
  - [ ] Practice explaining: the auth flow, the Sudoku algorithm, your CI/CD pipeline
  - [ ] Prepare the story: 'Tell me about a hard bug you fixed' — use your Sentry logs
  - [ ] Write 15 interview questions this project directly prepares you to answer
* **Recommended Resource:** [How to Talk About Projects in Interviews — Clément Mihailescu](https://www.youtube.com/watch?v=YJZCUhxNCv8)

</details>

<details>
<summary>📅 <b>Day 60 (Thu, July 31): 🚀 Launch Day</b></summary>

* **Goal:** App goes live publicly — you ship a real product
* **Key Concept:** *You built every layer of this. You can speak to every decision. That's your edge.*
* **Estimated Time:** 1h final checks · 2h launch posts · 2h engaging with comments
* **Tasks Checklist:**
  - [ ] Final production check: sign in, play both games, check leaderboard, test chatbot
  - [ ] LinkedIn launch post (story format): problem → what you built → challenges → what you learned → link
  - [ ] Share on dev.to, Reddit r/webdev — get real feedback from developers
  - [ ] Pin the project on your GitHub profile — recruiters will see it
  - [ ] You built something real, from scratch, in 60 days. That's not common.
* **Recommended Resource:** [How to Launch a Side Project — Pieter Levels](https://www.youtube.com/watch?v=6reLWfFNer0)

</details>


