import { useState, useEffect } from "react";

const PHASES = [
  {
    id: 1, emoji: "🏗️", name: "Foundation & Setup",
    dateRange: "June 2–8", color: "#38BDF8", glow: "#38BDF822",
    deliverable: "Next.js app live on Vercel with clean folder structure",
    days: [
      {
        day: 1, date: "Mon, June 2", title: "Dev Environment + Project Bootstrap",
        goal: "Next.js 14 app running locally AND deployed on Vercel by end of day",
        tasks: [
          "Install Node.js 20 LTS, VS Code extensions: ESLint, Prettier, Tailwind IntelliSense",
          "Bootstrap: npx create-next-app@latest — choose App Router, Tailwind, ESLint",
          "Spend 30 min understanding the folder structure: app/, public/, components/, lib/",
          "Initialize GitHub repo, push first commit with a proper commit message",
          "Connect to Vercel — every push to main auto-deploys. Understand why this matters.",
        ],
        resource: { title: "Next.js 14 Full Course — Codevolution (Ep 1–3)", url: "https://www.youtube.com/playlist?list=PLC3y8-rFHvwjOKd6gdf4iez1cnrFikezh" },
        concept: "What is SSR vs CSR vs SSG? Why does Next.js exist over plain React?",
        time: "1h setup · 2h folder structure · 1h Git+Vercel · 30min notes",
        linkedin: false,
      },
      {
        day: 2, date: "Tue, June 3", title: "Next.js App Router Deep Dive",
        goal: "Understand routing, layouts, and when to use Server vs Client components",
        tasks: [
          "Understand file-based routing: how app/page.js becomes a URL",
          "Create placeholder routes: /games, /games/tictactoe, /games/sudoku",
          "Understand layout.js — root layout with a shared navbar shell",
          "Read: difference between Server Components (default) and 'use client' components",
          "Build a basic Navbar component — structure only, no styling yet",
        ],
        resource: { title: "Next.js 14 Full Course — Codevolution (Ep 4–8)", url: "https://www.youtube.com/playlist?list=PLC3y8-rFHvwjOKd6gdf4iez1cnrFikezh" },
        concept: "Why use Server Components? What's the performance benefit vs traditional React?",
        time: "3h learning · 1.5h implementation · 30min notes",
        linkedin: false,
      },
      {
        day: 3, date: "Wed, June 4", title: "Tailwind CSS Basics",
        goal: "Understand Tailwind well enough to read and modify AI-generated code",
        tasks: [
          "Understand utility-first CSS — why no custom class names",
          "Learn key classes: flex, grid, p-, m-, text-, bg-, rounded, shadow, gap-",
          "Understand responsive prefixes: sm:, md:, lg: — mobile-first by default",
          "AI styles the navbar — you modify each class and understand what it does",
          "Create homepage layout: hero section + placeholder game cards",
        ],
        resource: { title: "Tailwind CSS Full Course — The Net Ninja", url: "https://www.youtube.com/playlist?list=PL4cUxeGkcC9gpXORlEHjc5bgnIi5HVfp9" },
        concept: "What is mobile-first design? Why does Tailwind enforce it with responsive prefixes?",
        time: "1.5h learning · 2.5h implementation · 30min notes",
        linkedin: false,
      },
      {
        day: 4, date: "Thu, June 5", title: "Next.js API Routes",
        goal: "Understand how server-side API routes work inside a Next.js app",
        tasks: [
          "Understand what API routes are — app/api/route.js pattern",
          "Create GET /api/health returning { status: 'ok', timestamp: Date.now() }",
          "Understand HTTP methods: GET, POST, PUT, DELETE and when each is appropriate",
          "Understand the Request/Response objects in Next.js Route Handlers",
          "Test your routes with Thunder Client (VS Code extension — free Postman)",
        ],
        resource: { title: "Next.js Route Handlers — Codevolution (Ep 13–15)", url: "https://www.youtube.com/playlist?list=PLC3y8-rFHvwjOKd6gdf4iez1cnrFikezh" },
        concept: "What's the difference between a Server Action and an API Route? When do you use each?",
        time: "2h learning · 2h implementation · 30min notes",
        linkedin: false,
      },
      {
        day: 5, date: "Fri, June 6", title: "Supabase Setup",
        goal: "Supabase project created, connected to Next.js via environment variables",
        tasks: [
          "Create Supabase account and new project",
          "Understand what Supabase gives you: PostgreSQL + Auth + Realtime + Storage",
          "Install @supabase/supabase-js and @supabase/ssr in your project",
          "Set up .env.local with NEXT_PUBLIC_SUPABASE_URL and ANON_KEY",
          "CRITICAL: understand why service_role key must NEVER go in frontend code",
        ],
        resource: { title: "Supabase Crash Course — Traversy Media", url: "https://www.youtube.com/watch?v=zBZgdTb-dns" },
        concept: "What is a Backend-as-a-Service (BaaS)? How is PostgreSQL different from MongoDB?",
        time: "2h learning · 2h setup · 30min notes",
        linkedin: false,
      },
      {
        day: 6, date: "Sat, June 7", title: "Database Schema Design",
        goal: "Design and create ALL tables for the entire app — done once, done right",
        tasks: [
          "Understand database normalization: avoid repeating data across tables",
          "Design tables: profiles, game_sessions, leaderboard_cache",
          "Create tables in Supabase dashboard with correct data types and constraints",
          "Understand primary keys, foreign keys, and relationships between tables",
          "Understand indexes: why add them and when (on columns you filter/sort by)",
        ],
        resource: { title: "Database Design for Beginners — Lucid Software", url: "https://www.youtube.com/watch?v=ztHopE5Wnpc" },
        concept: "What is database normalization? Can you explain 1NF, 2NF in simple terms?",
        time: "2h design on paper · 2h Supabase setup · 30min notes",
        linkedin: false,
      },
      {
        day: 7, date: "Sun, June 8", title: "Review + First LinkedIn Post",
        goal: "Clean GitHub history, first public update, concepts solid",
        tasks: [
          "Review Week 1 — can you explain why each technology exists without notes?",
          "Clean code: proper folder structure, README updated with project description",
          "Compile Notion notes: SSR/CSR, App Router, Supabase, key interview questions",
          "Post LinkedIn: 'Started building a full-stack game platform. Here's my tech stack and why I chose each piece...' (explain decisions, not just list them)",
          "Buffer: fix any setup issues that blocked you this week",
        ],
        resource: { title: "How to Write Dev LinkedIn Posts — Hrishikesh Kale", url: "https://www.youtube.com/watch?v=lv7WkfTHyg0" },
        concept: "Can you justify every tech stack choice to an interviewer?",
        time: "2h review · 1h cleanup · 1h LinkedIn · 30min notes",
        linkedin: true,
      },
    ],
  },
  {
    id: 2, emoji: "🔐", name: "Auth & Database",
    dateRange: "June 9–15", color: "#A78BFA", glow: "#A78BFA22",
    deliverable: "Google Sign-In working, user profile in DB, Sentry monitoring active",
    days: [
      {
        day: 8, date: "Mon, June 9", title: "OAuth 2.0 Theory",
        goal: "Understand the OAuth flow deeply before touching a single line of auth code",
        tasks: [
          "Watch: How OAuth 2.0 Authorization Code Flow works (Fireship)",
          "Understand: Access tokens vs Refresh tokens vs Session cookies — when each is used",
          "Enable Google provider in Supabase Auth dashboard settings",
          "Set up Google Cloud Console project, create OAuth 2.0 credentials",
          "Understand redirect URIs: why they must be whitelisted and what happens if not",
        ],
        resource: { title: "OAuth 2.0 Explained — Fireship", url: "https://www.youtube.com/watch?v=ZV5yTm4pT8g" },
        concept: "Draw the OAuth 2.0 Authorization Code Flow on a whiteboard. This is a common interview question.",
        time: "2h theory · 1.5h Google Cloud setup · 1h Supabase config",
        linkedin: false,
      },
      {
        day: 9, date: "Tue, June 10", title: "Implement Google Sign-In",
        goal: "User clicks 'Sign in with Google', authenticates, and is redirected back",
        tasks: [
          "Create Supabase client utilities for both server and browser use",
          "Build Sign-In page with Google button (use Supabase signInWithOAuth)",
          "Implement auth callback route: app/auth/callback/route.js",
          "Handle auth errors: expired token, user cancels, popup blocked",
          "Test: sign in, then check Supabase Auth dashboard to see user created",
        ],
        resource: { title: "Next.js + Supabase Auth — Official Supabase Docs (SSR guide)", url: "https://supabase.com/docs/guides/auth/server-side/nextjs" },
        concept: "Why store auth tokens in cookies vs localStorage? Which is safer and why?",
        time: "1h reading docs · 3h implementation · 30min testing",
        linkedin: false,
      },
      {
        day: 10, date: "Wed, June 11", title: "Protected Routes & Middleware",
        goal: "Unauthenticated users cannot access /games/* — redirected to sign-in",
        tasks: [
          "Understand Next.js Middleware: runs before every request, on the edge",
          "Write middleware.js to check session and redirect if not authenticated",
          "Understand why server-side auth checks are safer than client-side checks",
          "Protect all /games/* routes — only signed-in users can access",
          "Edge case: what happens when the token expires while a user is mid-game?",
        ],
        resource: { title: "Next.js Middleware — Codevolution", url: "https://www.youtube.com/watch?v=GvNPJMbG6Kw" },
        concept: "Why is server-side auth verification safer than client-only checks? What can an attacker do if only the client checks?",
        time: "1.5h theory · 2.5h implementation · 30min testing",
        linkedin: false,
      },
      {
        day: 11, date: "Thu, June 12", title: "User Profiles in Database",
        goal: "Every signed-in user has a profile row created automatically in DB",
        tasks: [
          "Create a Supabase trigger: auto-insert into profiles on new auth user signup",
          "Understand database triggers — when and why they're useful",
          "Fetch user profile server-side and display name/avatar in navbar",
          "Implement sign-out with redirect back to home page",
          "Enable Row Level Security on profiles: users can only read their own row",
        ],
        resource: { title: "Supabase RLS Tutorial — Jon Meyers", url: "https://www.youtube.com/watch?v=Ow_Uzedfohk" },
        concept: "What is Row Level Security? How does it compare to checking user ID in your API route?",
        time: "2h learning · 2h implementation · 30min notes",
        linkedin: false,
      },
      {
        day: 12, date: "Fri, June 13", title: "Auth UI & Error Handling",
        goal: "Polished auth flow with loading states and clear, user-friendly error messages",
        tasks: [
          "Add loading spinner during sign-in — don't leave users with a frozen screen",
          "Handle auth errors: display human-readable messages, never raw error objects",
          "Add skeleton loader for navbar while profile data is loading",
          "Test edge cases: no internet, popup blocked, account already linked to another email",
          "Rule: never show raw error stack traces to users — it's both bad UX and a security issue",
        ],
        resource: { title: "Error Handling Patterns in React — Jack Herrington", url: "https://www.youtube.com/watch?v=0qEHH4h3RNo" },
        concept: "What is a React Error Boundary? When would you use one vs try/catch?",
        time: "1h learning · 3h implementation · 30min testing",
        linkedin: false,
      },
      {
        day: 13, date: "Sat, June 14", title: "Sentry Error Monitoring",
        goal: "All frontend and backend errors automatically captured in Sentry dashboard",
        tasks: [
          "Create free Sentry account, create a new Next.js project",
          "Install @sentry/nextjs and run the setup wizard (it auto-configures Next.js)",
          "Understand what Sentry captures: errors, stack traces, user context, breadcrumbs",
          "Test it: throw a deliberate error in an API route, watch it appear in Sentry",
          "Set up email alerts for new errors — you know about issues before users report them",
        ],
        resource: { title: "Sentry for Next.js — Official Sentry Docs", url: "https://docs.sentry.io/platforms/javascript/guides/nextjs/" },
        concept: "What is observability? Explain the difference between logging, monitoring, and alerting.",
        time: "1.5h setup · 2h integration · 30min testing",
        linkedin: false,
      },
      {
        day: 14, date: "Sun, June 15", title: "Review + LinkedIn Post",
        goal: "Auth solid, monitoring live, ready to build games",
        tasks: [
          "Walk the entire auth flow without looking at code — can you explain every step?",
          "Update README: add auth setup instructions and architecture notes",
          "Notion update: OAuth flow diagram, RLS explanation, middleware concept",
          "Post LinkedIn: 'Built Google OAuth from scratch. Here's what I learned about the OAuth flow and why cookies > localStorage for auth...' Include a diagram.",
          "Ask one friend to test signing in — watch what confuses them",
        ],
        resource: { title: "Review your code like an interviewer would — read it fresh", url: "" },
        concept: "Can you whiteboard the entire auth flow end-to-end in 5 minutes?",
        time: "2h review · 1h LinkedIn · 1h buffer",
        linkedin: true,
      },
    ],
  },
  {
    id: 3, emoji: "❌⭕", name: "Tic-Tac-Toe",
    dateRange: "June 16–22", color: "#34D399", glow: "#34D39922",
    deliverable: "Fully playable Tic-Tac-Toe with DB history and working leaderboard",
    days: [
      {
        day: 15, date: "Mon, June 16", title: "Game Logic — Pure JavaScript",
        goal: "Write Tic-Tac-Toe logic as pure functions with zero UI — in a plain .js file",
        tasks: [
          "Create lib/tictactoe.js with: initBoard(), makeMove(), checkWinner(), isBoardFull()",
          "Key principle: game logic separated from UI — this is why you can test it",
          "Write the win detection: check all 8 winning lines (3 rows, 3 cols, 2 diagonals)",
          "Test every function in browser console — does it detect all win conditions?",
          "Understand immutability: return new board state instead of mutating the old one",
        ],
        resource: { title: "Build Tic-Tac-Toe in JavaScript — Web Dev Simplified", url: "https://www.youtube.com/watch?v=Y-GkMjUZsmM" },
        concept: "What is separation of concerns? Why does separating logic from UI make code more testable?",
        time: "1h watching · 3h implementation · 30min console testing",
        linkedin: false,
      },
      {
        day: 16, date: "Tue, June 17", title: "React Game Component",
        goal: "Tic-Tac-Toe is playable in the browser — two players, one keyboard",
        tasks: [
          "Build Board and Cell React components — use your pure logic functions",
          "Use useState to track: board state, current player, game status",
          "Wire logic to React events: clicking a cell calls makeMove()",
          "Show win/draw message with the winner's name",
          "Add restart button that resets to initial state",
        ],
        resource: { title: "Official React Tic-Tac-Toe Tutorial — React.dev", url: "https://react.dev/learn/tutorial-tic-tac-toe" },
        concept: "Explain the React rendering cycle. What triggers a re-render? What doesn't?",
        time: "30min reading · 3.5h implementation · 30min polish",
        linkedin: false,
      },
      {
        day: 17, date: "Wed, June 18", title: "Zustand State Management",
        goal: "Understand why global state exists and move game state to Zustand",
        tasks: [
          "Understand the problem first: what is prop drilling? When does it hurt?",
          "Install Zustand, create useGameStore with game state and actions",
          "Migrate game state from local useState into the Zustand store",
          "Understand when NOT to use global state — not everything belongs in Zustand",
          "Compare: Zustand vs Context API vs Redux — know the tradeoffs",
        ],
        resource: { title: "Zustand Tutorial — Codevolution", url: "https://www.youtube.com/watch?v=jLcF0Az1nx8" },
        concept: "What is prop drilling? When should you reach for global state vs local component state?",
        time: "1.5h theory · 2.5h implementation · 30min notes",
        linkedin: false,
      },
      {
        day: 18, date: "Thu, June 19", title: "Save Games to Database",
        goal: "Every completed game is persisted to Supabase with full game data",
        tasks: [
          "Create API route: POST /api/games — saves a completed game session",
          "Understand async/await — why we need it, how it works under the hood",
          "Call the API when game ends (win or draw) via Zustand action",
          "Save: winner_id, loser_id, result, duration_seconds, game_type",
          "Understand optimistic updates: update UI instantly, confirm from server",
        ],
        resource: { title: "Async/Await in JavaScript — Fireship", url: "https://www.youtube.com/watch?v=vn3tm0quoqE" },
        concept: "What is the JavaScript Event Loop? How does async/await work under the hood?",
        time: "1h async theory · 3h implementation · 30min testing",
        linkedin: false,
      },
      {
        day: 19, date: "Fri, June 20", title: "Game History Page",
        goal: "User can view all their past Tic-Tac-Toe games with results",
        tasks: [
          "Create /profile/history page — use a Server Component for data fetching",
          "Fetch game history from Supabase, sorted by date descending",
          "Display: date, result (Win/Loss/Draw), opponent name, duration",
          "Understand why a Server Component is better than useEffect for this",
          "Limit to last 20 games — add 'Load more' button for pagination",
        ],
        resource: { title: "Data Fetching in Next.js — Codevolution (Ep 19–22)", url: "https://www.youtube.com/playlist?list=PLC3y8-rFHvwjOKd6gdf4iez1cnrFikezh" },
        concept: "When to fetch data in a Server Component vs useEffect? What's the rendering difference?",
        time: "1h theory · 3h implementation · 30min polish",
        linkedin: false,
      },
      {
        day: 20, date: "Sat, June 21", title: "Leaderboard",
        goal: "Global leaderboard with real user data — wins, games played, win rate",
        tasks: [
          "Write SQL: SELECT user, COUNT wins, total games, win_rate GROUP BY user ORDER BY wins DESC",
          "Understand SQL: GROUP BY, COUNT, CASE WHEN, ORDER BY, LIMIT",
          "Create /leaderboard page — server-side rendered, no client loading state needed",
          "Show: rank #, avatar, username, wins, total games, win rate %",
          "Understand: leaderboard should be cached (revalidate every 60s), not fetched live each visit",
        ],
        resource: { title: "SQL for Beginners — freeCodeCamp", url: "https://www.youtube.com/watch?v=HXV3zeQKqGY" },
        concept: "What is database indexing? Would you add an index to the column this leaderboard sorts by?",
        time: "1h SQL learning · 3h implementation · 30min notes",
        linkedin: false,
      },
      {
        day: 21, date: "Sun, June 22", title: "Mobile Responsive + LinkedIn Post",
        goal: "Tic-Tac-Toe works on mobile — first complete feature shipped",
        tasks: [
          "Test in Chrome DevTools device mode: iPhone SE, iPhone 14, Android",
          "Fix: cell touch targets too small, font too large, layout breaks on narrow screens",
          "Update README with screenshots of the game and leaderboard",
          "Notion update: async/await, SQL aggregations, Zustand, Supabase CRUD",
          "Post LinkedIn: 'Shipped Tic-Tac-Toe with database, leaderboard, and game history. Here's what I learned about SQL aggregation and React state...'",
        ],
        resource: { title: "Responsive Design with Tailwind — Official Tailwind Docs", url: "https://tailwindcss.com/docs/responsive-design" },
        concept: "Can you explain your leaderboard SQL query step by step to an interviewer?",
        time: "2h mobile fixes · 1h README · 1h LinkedIn · 30min buffer",
        linkedin: true,
      },
    ],
  },
  {
    id: 4, emoji: "🔢", name: "Sudoku",
    dateRange: "June 23 – July 5", color: "#FBBF24", glow: "#FBBF2422",
    deliverable: "Full Sudoku game: generator, solver, timer, DB history, leaderboard",
    days: [
      {
        day: 22, date: "Mon, June 23", title: "Backtracking Algorithm",
        goal: "Understand backtracking deeply — this is a real CS concept interviewers love",
        tasks: [
          "Understand recursion first: implement factorial and fibonacci without looking it up",
          "Watch: What is backtracking? Why is it 'smart brute force'?",
          "Implement a simple N-Queens problem with backtracking to warm up",
          "Write notes: what types of problems use backtracking? What's the pattern?",
          "Understand time complexity: why Sudoku solver is O(9^m) where m = empty cells",
        ],
        resource: { title: "Backtracking Explained — Reducible", url: "https://www.youtube.com/watch?v=A80YzvNwqXA" },
        concept: "Explain backtracking. What is the time complexity of a brute-force Sudoku solver?",
        time: "2h learning · 2h practice on N-Queens · 30min notes",
        linkedin: false,
      },
      {
        day: 23, date: "Tue, June 24", title: "Sudoku Solver",
        goal: "A backtracking Sudoku solver that can crack any valid puzzle",
        tasks: [
          "Understand Sudoku constraints: each number 1-9 must appear once per row, column, and 3x3 box",
          "Write isValid(board, row, col, num) — checks all three constraints",
          "Write solveSudoku(board) — backtracking recursion that fills empty cells",
          "Test with a hard Sudoku from the internet — does it solve in under 1 second?",
          "This is LeetCode #37 — a real interview problem. Understand it fully.",
        ],
        resource: { title: "Sudoku Solver — NeetCode", url: "https://www.youtube.com/watch?v=eqUwSA0xI-s" },
        concept: "LeetCode #37: Sudoku Solver. Walk through your solution line by line.",
        time: "1h theory · 3h implementation · 30min stress testing",
        linkedin: false,
      },
      {
        day: 24, date: "Wed, June 25", title: "Sudoku Generator",
        goal: "Generate unique, valid Sudoku puzzles with exactly one solution",
        tasks: [
          "Generate a complete valid board: fill diagonal 3x3 boxes first, then use solver",
          "Create puzzle: remove cells from complete board one by one",
          "Verify uniqueness after each removal: solve it — is there still exactly one solution?",
          "Stop when target empty cells reached (easy/medium/hard thresholds)",
          "Store puzzles as 81-character strings: '53..7....6..195....' (. = empty)",
        ],
        resource: { title: "Sudoku Generator in JavaScript — Tech With Tim", url: "https://www.youtube.com/watch?v=G_UYXzGuqvM" },
        concept: "Why must a valid Sudoku puzzle have exactly one solution? How do you verify it programmatically?",
        time: "1h theory · 3.5h implementation · 30min testing",
        linkedin: false,
      },
      {
        day: 25, date: "Thu, June 26", title: "Difficulty Levels",
        goal: "Easy, Medium, Hard puzzles with appropriate challenge per level",
        tasks: [
          "Easy: remove 30–35 cells | Medium: 40–45 | Hard: 50–55",
          "Add difficulty selector on the game start screen",
          "Important insight: more removed cells doesn't always mean harder — location matters",
          "Optional: pre-generate 20 puzzles per difficulty on startup, cache them in DB",
          "Add difficulty badge shown during gameplay so user knows what they're solving",
        ],
        resource: { title: "Sudoku Difficulty Levels — Wikipedia (read the 'Variants' section)", url: "https://en.wikipedia.org/wiki/Sudoku_solving_algorithms" },
        concept: "How would you pre-generate and cache 1000 puzzles? Where would you store them?",
        time: "1h research · 3h implementation · 30min testing",
        linkedin: false,
      },
      {
        day: 26, date: "Fri, June 27", title: "Sudoku Grid UI",
        goal: "9×9 Sudoku board that looks correct — thick borders between 3×3 boxes",
        tasks: [
          "Build the 9×9 grid as a CSS Grid component — 9 columns, 9 rows",
          "Apply thick borders every 3 cells to visually separate the 3×3 boxes",
          "Show given (original) numbers in a different color — they're not editable",
          "Highlight: selected cell, same row, same column, same box (like real Sudoku apps)",
          "Handle: clicking a given cell should NOT allow editing",
        ],
        resource: { title: "CSS Grid Layout — Kevin Powell", url: "https://www.youtube.com/watch?v=rg7Fvvl3taU" },
        concept: "CSS Grid vs Flexbox — what's each best for? Which did you use for the Sudoku board and why?",
        time: "30min planning · 4h UI implementation",
        linkedin: false,
      },
      {
        day: 27, date: "Sat, June 28", title: "Input, Validation & Number Pad",
        goal: "User can input numbers via keyboard and mobile number pad with real-time validation",
        tasks: [
          "Keyboard: 1–9 fills selected cell, Delete/Backspace clears it, Arrow keys navigate",
          "Mobile: build a number pad (buttons 1–9 + erase) below the grid",
          "Real-time validation: highlight invalid cells in red as user types",
          "Mistake counter: track errors, warn at 3 mistakes, game-over option at 5",
          "Hint button: reveal one correct cell — limit 3 hints per game",
        ],
        resource: { title: "Keyboard Events in React — Web Dev Simplified", url: "https://www.youtube.com/watch?v=1GRgFfAe6K8" },
        concept: "How do you handle keyboard accessibility in web apps? What is focus management?",
        time: "4h implementation · 30min mobile testing · 30min notes",
        linkedin: false,
      },
      {
        day: 28, date: "Sun, June 29", title: "Buffer + LinkedIn Post",
        goal: "Sudoku UI complete, share progress, catch up on anything behind",
        tasks: [
          "Review Days 22–27: fix any rough edges in the Sudoku UI",
          "Post LinkedIn: 'Implemented a Sudoku generator from scratch using backtracking recursion. Here's a visual explanation of how it works...' Include code snippet.",
          "Notion update: backtracking, recursion, CSS Grid, time complexity",
          "Buffer: if anything is behind schedule, this is the day to catch up",
          "Plan the next 7 days: what's the hardest part ahead?",
        ],
        resource: { title: "How to Post Technical Content on LinkedIn", url: "https://www.youtube.com/watch?v=Qid0vfMwEXU" },
        concept: "Can you explain your backtracking Sudoku solver to someone non-technical?",
        time: "1.5h LinkedIn · 1.5h buffer · 1h review · 30min planning",
        linkedin: true,
      },
      {
        day: 29, date: "Mon, June 30", title: "Timer, Auto-Save & Pause",
        goal: "Game tracks time accurately and saves progress automatically",
        tasks: [
          "Implement game timer using setInterval inside useEffect",
          "CRITICAL: clear interval on component unmount — or you have a memory leak",
          "Pause timer when browser tab is not visible (Page Visibility API)",
          "Auto-save game state to Supabase every 30 seconds",
          "Resume: when user returns to /games/sudoku, load their in-progress game",
        ],
        resource: { title: "useEffect & Timers in React — Jack Herrington", url: "https://www.youtube.com/watch?v=QQYeipc_cik" },
        concept: "What is a memory leak in React? Give two specific examples of how they happen.",
        time: "1h theory · 3.5h implementation · 30min testing",
        linkedin: false,
      },
      {
        day: 30, date: "Tue, July 1", title: "Save Completed Games",
        goal: "Finished games are stored with all stats for history and leaderboard",
        tasks: [
          "On game complete: save puzzle_string, solution, time_taken, difficulty, mistakes, hints_used",
          "Mark auto-saves as status='in_progress', on win update to status='completed'",
          "Delete in-progress save on game completion (avoid orphan records)",
          "Game complete screen: show time, mistakes, compare to your personal best",
          "Think: what data would you want for analytics if 10,000 users played?",
        ],
        resource: { title: "Supabase CRUD Operations — Official Supabase Docs", url: "https://supabase.com/docs/guides/database/tables" },
        concept: "How do you design a schema that handles both real-time saves and completed game analytics?",
        time: "30min design · 3.5h implementation · 30min testing",
        linkedin: false,
      },
      {
        day: 31, date: "Wed, July 2", title: "Sudoku History & Leaderboard",
        goal: "Sudoku leaderboard shows fastest times per difficulty, with personal bests",
        tasks: [
          "Merge Sudoku into game history page — tab switcher between TTT and Sudoku",
          "Sudoku leaderboard: ranked by time_taken, filterable by difficulty",
          "Profile page: show personal best for each difficulty",
          "Understand: why leaderboard must be filtered by difficulty (fairness)",
          "Learn SQL RANK() window function — use it for leaderboard ranking",
        ],
        resource: { title: "SQL Window Functions — Joey Blue", url: "https://www.youtube.com/watch?v=Ww71knvhQ-s" },
        concept: "What is a SQL window function? How does RANK() differ from ROW_NUMBER()?",
        time: "1h SQL learning · 3h implementation · 30min testing",
        linkedin: false,
      },
      {
        day: 32, date: "Thu, July 3", title: "Unified Dashboard",
        goal: "Home screen shows both games with user stats and resume functionality",
        tasks: [
          "Build /games hub: game selection cards for TTT and Sudoku",
          "Show user stats on home: total games, wins, best Sudoku time",
          "Show 'Continue game' card if user has an in-progress Sudoku",
          "Add skeleton loaders for stats (not spinners — know the difference)",
          "Make it mobile-first — test on small screen first, then scale up",
        ],
        resource: { title: "Skeleton Screen UI Pattern — Google Web Dev", url: "https://www.youtube.com/watch?v=0X4jGwzqMgk" },
        concept: "What is a skeleton screen and why is it better UX than a loading spinner?",
        time: "30min planning · 4h implementation",
        linkedin: false,
      },
      {
        day: 33, date: "Fri, July 4", title: "React Performance",
        goal: "Understand and fix unnecessary re-renders in the Sudoku board",
        tasks: [
          "Open React DevTools Profiler — record a few cell clicks, see what re-renders",
          "Understand: when does React re-render? (state change, parent re-render, context change)",
          "Apply useMemo to the Sudoku generator (expensive — don't rerun on every render)",
          "Apply useCallback to event handlers passed to child components",
          "Apply React.memo() to the Cell component — measure the difference",
        ],
        resource: { title: "React Performance Deep Dive — Web Dev Simplified", url: "https://www.youtube.com/watch?v=TIF3-K2VgKY" },
        concept: "What is memoization? Difference between useMemo and useCallback? When is React.memo overkill?",
        time: "2h learning · 2h profiling and optimization · 30min notes",
        linkedin: false,
      },
      {
        day: 34, date: "Sat, July 5", title: "Unit Testing Game Logic",
        goal: "Core game logic has Jest tests — confidence that refactoring won't break things",
        tasks: [
          "Install and configure Jest for Next.js (use jest.config.js + babel transform)",
          "Write tests for TTT: checkWinner() catches all 8 win conditions and draws",
          "Write tests for Sudoku: isValid(), solveSudoku() returns correct solution",
          "Write test for generator: every generated puzzle has exactly one solution",
          "Add Jest to GitHub Actions CI — tests must pass before merging to main",
        ],
        resource: { title: "Jest Crash Course — Traversy Media", url: "https://www.youtube.com/watch?v=7r4xVDI2vho" },
        concept: "What is TDD? What's the difference between unit, integration, and end-to-end tests?",
        time: "1.5h learning · 3h writing tests · 30min CI integration",
        linkedin: false,
      },
    ],
  },
  {
    id: 5, emoji: "⚙️", name: "CI/CD & DevOps",
    dateRange: "July 6–12", color: "#F87171", glow: "#F8717122",
    deliverable: "Automated CI/CD pipeline, branch protection, env management, RLS policies",
    days: [
      {
        day: 35, date: "Sun, July 6", title: "CI/CD Concepts + LinkedIn Post",
        goal: "Understand what CI/CD is conceptually before writing a single YAML file",
        tasks: [
          "Understand the problem CI/CD solves: manual deploys = human error at scale",
          "Learn: pipeline → build → artifact → deploy. What each word means.",
          "Distinguish: CI (every push gets tested) vs CD (every green push gets deployed)",
          "Look at your Vercel dashboard — you already have basic CD running! Understand it.",
          "Post LinkedIn: 'Shipped Sudoku! Here's how I built the generator algorithm with backtracking...'",
        ],
        resource: { title: "CI/CD in 100 Seconds — Fireship", url: "https://www.youtube.com/watch?v=scEDHsr3APg" },
        concept: "Explain the difference between Continuous Integration, Continuous Delivery, and Continuous Deployment",
        time: "2h learning · 1h LinkedIn · 1h buffer · 30min notes",
        linkedin: true,
      },
      {
        day: 36, date: "Mon, July 7", title: "GitHub Actions CI Pipeline",
        goal: "Every pull request automatically runs linting and tests — no broken code merges",
        tasks: [
          "Understand GitHub Actions: workflow files, jobs, steps, runners, triggers",
          "Create .github/workflows/ci.yml — triggers on pull_request to main",
          "CI steps: checkout code → install deps → run ESLint → run Jest tests",
          "Make a PR with a deliberate failing test — watch CI fail and block the merge",
          "Set up branch protection rules: require CI to pass before any merge to main",
        ],
        resource: { title: "GitHub Actions Tutorial — TechWorld with Nana", url: "https://www.youtube.com/watch?v=R8_veQiYBjI" },
        concept: "What is a GitHub Actions runner? What's the difference between a job and a step in a workflow?",
        time: "2h learning · 2.5h implementation · 30min testing",
        linkedin: false,
      },
      {
        day: 37, date: "Tue, July 8", title: "CD Pipeline + Git Branch Strategy",
        goal: "Clean Git workflow: feature-branch → PR → CI green → merge → auto-deploy",
        tasks: [
          "Extend CI workflow: on merge to main, trigger Vercel production deploy",
          "Understand Vercel preview deployments — every PR gets its own URL",
          "Learn Git strategies: Git Flow vs trunk-based development — pros/cons of each",
          "Practice the full workflow: branch → code → PR → CI green → merge → deployed",
          "Add CI status badge to README: shows green/red on your GitHub profile",
        ],
        resource: { title: "Git Branching Strategies — ByteByteGo", url: "https://www.youtube.com/watch?v=U_IFGpJDbeU" },
        concept: "Explain trunk-based development. Why do companies like Google prefer it over Git Flow?",
        time: "1.5h learning · 2.5h setup · 30min testing",
        linkedin: false,
      },
      {
        day: 38, date: "Wed, July 9", title: "Environment Management",
        goal: "Proper separation of dev / staging / production — secrets never in code",
        tasks: [
          "Understand: why separate environments? What goes wrong without them?",
          "Create a separate Supabase project for staging (free to do)",
          "Configure Vercel env vars per environment: Development / Preview / Production",
          "Audit: is .env.local in your .gitignore? Verify nothing sensitive was committed",
          "Add secrets to GitHub Actions via repository secrets settings",
        ],
        resource: { title: "Environment Variables Best Practices — Fireship", url: "https://www.youtube.com/watch?v=17UVejOw3zA" },
        concept: "What is the 12-Factor App methodology? How does it handle environment config?",
        time: "1.5h learning · 3h setup · 30min documentation",
        linkedin: false,
      },
      {
        day: 39, date: "Thu, July 10", title: "Database Migrations",
        goal: "Every schema change is versioned and reproducible across environments",
        tasks: [
          "Understand: why can't you just edit tables directly in production?",
          "Learn Supabase CLI: supabase db diff to detect changes, supabase db push to apply",
          "Create a migration: add a column to profiles (e.g., total_games_played)",
          "Understand: rolling migrations (backward compatible) vs destructive migrations",
          "Document: current DB schema in the README — a new developer should understand it",
        ],
        resource: { title: "Supabase CLI & Migrations — Official Supabase Docs", url: "https://supabase.com/docs/guides/cli/managing-environments" },
        concept: "What is a database migration? What could go catastrophically wrong with a bad migration on production?",
        time: "2h learning · 2.5h implementation · 30min notes",
        linkedin: false,
      },
      {
        day: 40, date: "Fri, July 11", title: "Row Level Security — Full Audit",
        goal: "Every Supabase table has RLS policies — no user can read another user's private data",
        tasks: [
          "List every table — check that RLS is enabled on each one",
          "Write policy: SELECT on game_sessions where auth.uid() = user_id",
          "Write policy: SELECT on leaderboard is allowed for all (public read)",
          "Test RLS: use Supabase JS client as a different user, try to read another user's sessions",
          "Understand: RLS is enforced at the DB level — no API bug can bypass it",
        ],
        resource: { title: "Supabase RLS Deep Dive — Official Supabase YouTube", url: "https://www.youtube.com/watch?v=Ow_Uzedfohk" },
        concept: "What is the principle of least privilege? How does Supabase RLS implement it?",
        time: "2h learning · 2.5h implementation · 30min testing",
        linkedin: false,
      },
      {
        day: 41, date: "Sat, July 12", title: "Review + LinkedIn Post",
        goal: "DevOps layer solid — pipeline working, environments clean, secrets safe",
        tasks: [
          "Walk your CI/CD pipeline from push to deploy — explain each step aloud",
          "Audit: any hardcoded secrets? Any .env values committed? Check git log.",
          "Notion update: CI/CD flow, 12-factor app, migrations, RLS policies",
          "Post LinkedIn: 'Set up CI/CD pipelines with GitHub Actions. Every PR now triggers automated tests and a preview deployment...' Show the workflow file.",
          "Buffer: finish anything incomplete from the week",
        ],
        resource: { title: "DevOps for Developers — TechWorld with Nana", url: "https://www.youtube.com/watch?v=0yWAtQ6wYNM" },
        concept: "Walk through your full deployment pipeline as if explaining to an interviewer",
        time: "1.5h review · 1h LinkedIn · 1.5h buffer · 30min notes",
        linkedin: true,
      },
    ],
  },
  {
    id: 6, emoji: "🤖", name: "AI Chatbot",
    dateRange: "July 13–19", color: "#818CF8", glow: "#818CF822",
    deliverable: "Streaming AI support chatbot powered by Groq (free), rate-limited, context-aware",
    days: [
      {
        day: 42, date: "Sun, July 13", title: "LLM APIs & Groq Setup",
        goal: "Understand how LLM APIs work and get a free Groq API key working",
        tasks: [
          "Understand: what is a token? What is a context window? What is temperature?",
          "Create Groq account (completely free), get API key — Llama 3.1 is fast and free",
          "Test Groq in Thunder Client: POST to Groq API, send a message, read response",
          "Understand: system prompt (who the AI is) vs user messages vs assistant messages",
          "CRITICAL: always call LLM APIs from your server-side API routes, never from the client",
        ],
        resource: { title: "Groq API Quickstart — Official Groq Docs", url: "https://console.groq.com/docs/quickstart" },
        concept: "What is a context window? What does 'temperature' do in an LLM? When would you set it to 0?",
        time: "2h learning · 2h API exploration · 30min notes",
        linkedin: false,
      },
      {
        day: 43, date: "Mon, July 14", title: "Chatbot UI",
        goal: "Floating chat button with a clean message interface, works on mobile",
        tasks: [
          "Build: floating chat bubble button fixed to bottom-right corner",
          "Build: chat window with message list, input field, and send button",
          "Handle: open/close toggle, messages array in local state",
          "Style: user messages right-aligned, bot messages left-aligned, different colors",
          "Mobile: chat window must not cover the game — position and size it carefully",
        ],
        resource: { title: "Build a Chat Interface in React — Web Dev Simplified", url: "https://www.youtube.com/watch?v=tF_ab_SJvtQ" },
        concept: "How do you manage a growing list of chat messages in React state efficiently?",
        time: "4.5h implementation · 30min mobile testing",
        linkedin: false,
      },
      {
        day: 44, date: "Tue, July 15", title: "Connect Groq + Streaming Responses",
        goal: "Bot responds with streaming text — characters appear as they're generated",
        tasks: [
          "Create API route: POST /api/chat — receives user message, calls Groq",
          "Implement streaming with ReadableStream — send chunks as they arrive from Groq",
          "Display streaming tokens in real-time: update the bot message as chunks arrive",
          "Understand: streaming feels faster even when total time is the same — perceived performance",
          "Handle: API down, rate limit hit, network failure — all need user-facing error states",
        ],
        resource: { title: "AI SDK Streaming in Next.js — Vercel AI SDK Docs", url: "https://sdk.vercel.ai/docs/getting-started/nextjs-app-router" },
        concept: "What is Server-Sent Events (SSE)? How does HTTP streaming work at a protocol level?",
        time: "1.5h learning · 3h implementation · 30min testing",
        linkedin: false,
      },
      {
        day: 45, date: "Wed, July 16", title: "Prompt Engineering",
        goal: "Chatbot knows your app inside out and gives accurate, helpful answers",
        tasks: [
          "Write a detailed system prompt: what the app is, what games exist, rules, common issues",
          "Add FAQ content: top 10 questions users might ask, with correct answers",
          "Learn few-shot prompting: give examples of a good question-answer pair in the prompt",
          "Test edge cases: user asks something totally off-topic, user is rude or confusing",
          "Add guardrail instruction: if question isn't about the app, politely redirect",
        ],
        resource: { title: "Prompt Engineering Guide — Anthropic", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview" },
        concept: "What is prompt injection? How could a malicious user try to manipulate your chatbot?",
        time: "2h prompt engineering · 2.5h testing and refinement",
        linkedin: false,
      },
      {
        day: 46, date: "Thu, July 17", title: "Context from Error Logs",
        goal: "Chatbot can help users with known bugs and common issues using your error log",
        tasks: [
          "Create a knowledge base doc: known issues and their resolutions (from Sentry logs)",
          "Include this knowledge base in the chatbot system prompt as context",
          "Test: 'I can't sign in with Google' — does bot give the correct troubleshooting steps?",
          "Design it so knowledge base can be updated in Notion without touching code",
          "Learn what RAG (Retrieval-Augmented Generation) is — this is a simplified version of it",
        ],
        resource: { title: "What is RAG? — IBM Technology", url: "https://www.youtube.com/watch?v=T-D1OfcDW1M" },
        concept: "What is RAG? How does it differ from fine-tuning an LLM?",
        time: "1.5h RAG concepts · 3h implementation · 30min testing",
        linkedin: false,
      },
      {
        day: 47, date: "Fri, July 18", title: "Rate Limiting the Chatbot",
        goal: "Users can't abuse the chatbot — free Groq quota stays safe",
        tasks: [
          "Track message count per user per hour in Supabase",
          "Limit: 20 chatbot messages per user per hour",
          "Show user: 'X messages remaining this hour' inside the chat window",
          "Block unauthenticated users from accessing the chatbot entirely",
          "Understand: why rate limiting is non-optional when using a free-tier API",
        ],
        resource: { title: "Rate Limiting in Next.js API Routes — Upstash Docs", url: "https://upstash.com/docs/redis/sdks/ratelimit-ts/overview" },
        concept: "What is the difference between rate limiting and throttling? When would you use each?",
        time: "1.5h learning · 3h implementation · 30min testing",
        linkedin: false,
      },
      {
        day: 48, date: "Sat, July 19", title: "Review + LinkedIn Post",
        goal: "Chatbot shipped, rate-limited, context-aware — ready for real users",
        tasks: [
          "Test 5 real user scenarios: sign-in issue, forgot how to play, leaderboard question",
          "Update system prompt based on where the bot gave wrong or unhelpful answers",
          "Post LinkedIn: 'Built an AI support chatbot using Groq (free Llama 3.1). Here's how prompt engineering and rate limiting work...'",
          "Notion update: LLMs, streaming, RAG, rate limiting",
          "Buffer: any fixes from the week",
        ],
        resource: { title: "AI Product Engineering — a16z (YouTube)", url: "https://www.youtube.com/watch?v=wLJGGUHh4ZU" },
        concept: "How would you scale this chatbot architecture to support 10,000 concurrent users?",
        time: "1.5h testing · 1h prompt updates · 1h LinkedIn · 1h buffer",
        linkedin: true,
      },
    ],
  },
  {
    id: 7, emoji: "🛡️", name: "Security & Testing",
    dateRange: "July 20–26", color: "#FB923C", glow: "#FB923C22",
    deliverable: "Hardened API, validated inputs, full test coverage on critical paths, a11y compliant",
    days: [
      {
        day: 49, date: "Sun, July 20", title: "Security Fundamentals",
        goal: "Understand the main web vulnerabilities before writing a line of security code",
        tasks: [
          "Read OWASP Top 10 — understand what XSS, CSRF, SQL Injection, and IDOR are",
          "Understand: why Supabase parameterized queries prevent SQL injection by default",
          "Coordinate with your security friend: send them your codebase, ask what they'd attack first",
          "Create a security checklist in Notion: go through it for every API route you've built",
          "Read your own code as an attacker: what endpoint could be abused? What data could leak?",
        ],
        resource: { title: "Web Security in 100 Seconds — Fireship", url: "https://www.youtube.com/watch?v=t4DKqHFB0s4" },
        concept: "Explain XSS. How does React prevent it by default? When can XSS still happen in React apps?",
        time: "3h learning · 1.5h audit with friend · 30min checklist",
        linkedin: false,
      },
      {
        day: 50, date: "Mon, July 21", title: "Input Validation with Zod",
        goal: "No API route accepts unvalidated input — every request is schema-checked",
        tasks: [
          "Install Zod — the best TypeScript/JS schema validation library",
          "Create Zod schemas for every POST/PUT API route body",
          "Validate on both client (UX, fast feedback) AND server (security, non-negotiable)",
          "Sanitize: never render user-submitted text as raw HTML (dangerouslySetInnerHTML is banned)",
          "Test: send malformed JSON, wrong types, missing fields — all should return 400 with clear errors",
        ],
        resource: { title: "Zod for Input Validation — Matt Pocock (Total TypeScript)", url: "https://www.youtube.com/watch?v=L6BE-U3oy80" },
        concept: "What is the difference between input validation and input sanitization? Why do you need both?",
        time: "1.5h Zod learning · 3h implementation · 30min testing",
        linkedin: false,
      },
      {
        day: 51, date: "Tue, July 22", title: "API Hardening & Rate Limiting",
        goal: "All routes protected, key endpoints rate-limited, security headers set",
        tasks: [
          "Audit every API route: does it verify auth before doing anything?",
          "Add rate limiting to game-save routes (prevent score farming abuse)",
          "Add security headers in next.config.js: X-Frame-Options, X-Content-Type-Options, CSP",
          "Add request body size limits — prevent large payload attacks on API routes",
          "Understand CORS: your API only accepts requests from your own domain",
        ],
        resource: { title: "HTTP Security Headers — Scott Helme", url: "https://www.youtube.com/watch?v=9i8cSVMi0Yk" },
        concept: "What is a Content Security Policy (CSP)? What attack does it prevent?",
        time: "1.5h learning · 3h implementation · 30min testing",
        linkedin: false,
      },
      {
        day: 52, date: "Wed, July 23", title: "Integration Tests",
        goal: "Critical API routes have automated tests that run in CI on every PR",
        tasks: [
          "Write integration test: POST /api/games with valid data → returns 201",
          "Write integration test: POST /api/games without auth → returns 401",
          "Write integration test: POST /api/games with invalid body → returns 400",
          "Write integration test: GET /api/leaderboard returns ranked array",
          "Add integration tests to CI — they block merges just like unit tests",
        ],
        resource: { title: "Testing Next.js API Routes — Josh tried coding", url: "https://www.youtube.com/watch?v=AS79oJ3Fcf0" },
        concept: "What's the difference between a test mock and a stub? When do you use each?",
        time: "1.5h learning · 3h writing tests · 30min CI integration",
        linkedin: false,
      },
      {
        day: 53, date: "Thu, July 24", title: "Accessibility (a11y)",
        goal: "App works with keyboard navigation and passes basic WCAG AA standards",
        tasks: [
          "Install axe DevTools Chrome extension — run audit on every page",
          "Fix: every interactive element has an aria-label (buttons, cells, inputs)",
          "Fix: keyboard navigation works for both games end-to-end (Tab, Enter, Arrow keys)",
          "Fix: color contrast ratios pass WCAG AA (4.5:1 for normal text)",
          "Test: complete an entire Tic-Tac-Toe game using only the keyboard",
        ],
        resource: { title: "Web Accessibility in 100 Seconds — Fireship", url: "https://www.youtube.com/watch?v=e2nkq3h1Wood" },
        concept: "What is WCAG? What is the difference between Level A, AA, and AAA compliance?",
        time: "1.5h learning · 3h fixes · 30min testing",
        linkedin: false,
      },
      {
        day: 54, date: "Fri, July 25", title: "SEO & Open Graph",
        goal: "App looks professional when shared on LinkedIn, WhatsApp, or Twitter",
        tasks: [
          "Add Next.js Metadata API to every page: title, description",
          "Add Open Graph tags: og:title, og:description, og:image for social sharing",
          "Test with opengraph.xyz — see exactly how each page previews when shared",
          "Add sitemap.xml and robots.txt (Next.js can generate these automatically)",
          "Understand: which pages benefit from SSR vs SSG for SEO purposes?",
        ],
        resource: { title: "Next.js SEO & Metadata — Codevolution", url: "https://www.youtube.com/watch?v=iyAzN9oCo44" },
        concept: "What is the difference between SSR and SSG from an SEO perspective?",
        time: "1.5h learning · 3h implementation · 30min testing",
        linkedin: false,
      },
      {
        day: 55, date: "Sat, July 26", title: "Lighthouse Audit + LinkedIn Post",
        goal: "90+ on all four Lighthouse metrics — production quality confirmed",
        tasks: [
          "Run Lighthouse audit (Chrome DevTools) on home, game, and leaderboard pages",
          "Target: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+",
          "Fix the biggest Lighthouse issues (usually image optimization, unused JS, contrast)",
          "Post LinkedIn: 'Made my app production-ready: security headers, input validation, accessibility, and 90+ Lighthouse scores...'",
          "Notion update: OWASP, Zod, a11y, SEO, security headers",
        ],
        resource: { title: "Lighthouse Performance Optimization — Google Chrome Developers", url: "https://developer.chrome.com/docs/lighthouse/overview/" },
        concept: "What does the Lighthouse Performance score measure? What commonly tanks it?",
        time: "1h audit · 1.5h fixes · 1h LinkedIn · 1h buffer",
        linkedin: true,
      },
    ],
  },
  {
    id: 8, emoji: "🚀", name: "Polish & Launch",
    dateRange: "July 27–31", color: "#4ADE80", glow: "#4ADE8022",
    deliverable: "Live app, launch post on LinkedIn, portfolio-ready GitHub repo",
    days: [
      {
        day: 56, date: "Sun, July 27", title: "Beta Testing with Real Users",
        goal: "Real users will find bugs in 10 minutes that you missed in 60 days",
        tasks: [
          "Share with 3–5 friends: specifically ask your security friend to probe it",
          "Observe one person using the app without telling them anything — watch where they get stuck",
          "Collect structured feedback via a Google Form (5 questions max)",
          "Categorize bugs: P0 (breaks everything), P1 (significant issue), P2 (minor)",
          "Write down every confusing UI moment — these are your UX bugs",
        ],
        resource: { title: "How to Run a User Test — Nielsen Norman Group", url: "https://www.youtube.com/watch?v=sQ-tVNKhOEY" },
        concept: "What is usability testing? How is it different from QA/functional testing?",
        time: "1h setup · 2h test sessions · 1h notes · 30min prioritization",
        linkedin: false,
      },
      {
        day: 57, date: "Mon, July 28", title: "Critical Bug Fixes",
        goal: "All P0 and P1 bugs from beta testing are resolved",
        tasks: [
          "Fix the top 5 most critical issues from friend feedback",
          "Add missing UX polish: empty states, error messages, loading states for all async ops",
          "Final Sentry review: are errors captured correctly? Any unhandled rejections?",
          "Security final review with your friend: any remaining issues to fix?",
          "Regression test: do all existing features still work after your fixes?",
        ],
        resource: { title: "Debug Like a Senior Dev — Fireship", url: "https://www.youtube.com/watch?v=l8pe-JSmfLw" },
        concept: "How do you prioritize bugs? Explain P0/P1/P2/P3 severity classifications.",
        time: "5h focused debugging and fixing",
        linkedin: false,
      },
      {
        day: 58, date: "Tue, July 29", title: "README & Documentation",
        goal: "GitHub README that makes a recruiter or interviewer want to look at your code",
        tasks: [
          "README must have: project description, tech stack, architecture diagram, feature list, setup guide",
          "Record a 60-second demo GIF (use Loom or ScreenToGif — free)",
          "Add screenshots of: game screen, leaderboard, profile page, mobile view",
          "Write a 'What I learned' section — this is the most important part for interviews",
          "Clean Git history: every commit message should describe what changed and why",
        ],
        resource: { title: "How to Write a Great README — GitHub", url: "https://www.youtube.com/watch?v=E6NO0rgFub4" },
        concept: "What should a README include to make a strong impression in a job interview?",
        time: "4.5h documentation · 30min final cleanup",
        linkedin: false,
      },
      {
        day: 59, date: "Wed, July 30", title: "Interview Prep Compilation",
        goal: "Every architectural decision documented — you can answer why for everything",
        tasks: [
          "Compile all Notion notes into a master 'Project Decisions' doc",
          "For every major decision: write why you made it (interviewers ALWAYS ask this)",
          "Practice explaining: the auth flow, the Sudoku algorithm, your CI/CD pipeline",
          "Prepare the story: 'Tell me about a hard bug you fixed' — use your Sentry logs",
          "Write 15 interview questions this project directly prepares you to answer",
        ],
        resource: { title: "How to Talk About Projects in Interviews — Clément Mihailescu", url: "https://www.youtube.com/watch?v=YJZCUhxNCv8" },
        concept: "Can you whiteboard the entire system architecture in under 5 minutes?",
        time: "5h documentation, prep, and practice",
        linkedin: false,
      },
      {
        day: 60, date: "Thu, July 31", title: "🚀 Launch Day",
        goal: "App goes live publicly — you ship a real product",
        tasks: [
          "Final production check: sign in, play both games, check leaderboard, test chatbot",
          "LinkedIn launch post (story format): problem → what you built → challenges → what you learned → link",
          "Share on dev.to, Reddit r/webdev — get real feedback from developers",
          "Pin the project on your GitHub profile — recruiters will see it",
          "You built something real, from scratch, in 60 days. That's not common.",
        ],
        resource: { title: "How to Launch a Side Project — Pieter Levels", url: "https://www.youtube.com/watch?v=6reLWfFNer0" },
        concept: "You built every layer of this. You can speak to every decision. That's your edge.",
        time: "1h final checks · 2h launch posts · 2h engaging with comments",
        linkedin: true,
      },
    ],
  },
];

const STACK = [
  { name: "Next.js 14", role: "Framework", why: "Industry standard React framework. SSR, routing, API routes in one.", color: "#38BDF8" },
  { name: "Supabase", role: "Database + Auth + Realtime", why: "PostgreSQL + Google Auth + future multiplayer — all free tier.", color: "#34D399" },
  { name: "Tailwind CSS", role: "Styling", why: "AI handles styling. You need to read and modify it.", color: "#FBBF24" },
  { name: "Zustand", role: "State Management", why: "Simpler than Redux, better than Context for this scale.", color: "#A78BFA" },
  { name: "Vercel", role: "Deployment", why: "Zero-config deploys for Next.js. Free tier covers you.", color: "#F1F5F9" },
  { name: "GitHub Actions", role: "CI/CD", why: "Industry standard. Every company uses this or similar.", color: "#F87171" },
  { name: "Sentry", role: "Error Monitoring", why: "Know about bugs before users tell you. Free tier.", color: "#FB923C" },
  { name: "Groq API", role: "AI Chatbot", why: "Free Llama 3.1. Fast, no credit card. Real LLM API experience.", color: "#818CF8" },
  { name: "Jest", role: "Testing", why: "Proves your game logic works. Required for CI pipeline.", color: "#4ADE80" },
  { name: "Zod", role: "Validation", why: "Schema validation for all API inputs. Security + DX.", color: "#60A5FA" },
];

export default function Roadmap() {
  const [activePhase, setActivePhase] = useState(0);
  const [expandedDay, setExpandedDay] = useState(null);
  const [completed, setCompleted] = useState({});
  const [view, setView] = useState("roadmap"); // roadmap | stack

  useEffect(() => {
    window.storage?.get("gp-roadmap-v1").then(r => {
      if (r?.value) setCompleted(JSON.parse(r.value));
    }).catch(() => {});
  }, []);

  const toggleDay = async (key) => {
    const updated = { ...completed, [key]: !completed[key] };
    setCompleted(updated);
    try { await window.storage?.set("gp-roadmap-v1", JSON.stringify(updated)); } catch {}
  };

  const totalDays = PHASES.reduce((a, p) => a + p.days.length, 0);
  const doneCount = Object.values(completed).filter(Boolean).length;
  const pct = Math.round((doneCount / totalDays) * 100);
  const phase = PHASES[activePhase];

  const s = {
    wrap: { fontFamily: "'DM Sans', system-ui, sans-serif", background: "#080C14", minHeight: "100vh", padding: "20px 16px 48px", color: "#E2E8F0", maxWidth: 860, margin: "0 auto" },
    h1: { fontSize: 22, fontWeight: 800, margin: "0 0 2px", background: "linear-gradient(135deg, #F8FAFC 0%, #94A3B8 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
    sub: { fontSize: 12, color: "#475569", margin: "0 0 18px" },
    barBg: { background: "#0F172A", borderRadius: 99, height: 6, marginBottom: 4 },
    bar: (p, c) => ({ background: `linear-gradient(90deg, ${c}, ${c}99)`, height: 6, borderRadius: 99, width: `${p}%`, transition: "width 0.5s ease" }),
    tabs: { display: "flex", gap: 6, borderBottom: "1px solid #1E293B", marginBottom: 20, paddingBottom: 0, flexWrap: "wrap" },
    tab: (active) => ({ background: active ? "#1E293B" : "transparent", color: active ? "#F1F5F9" : "#475569", border: "none", borderBottom: active ? "2px solid #38BDF8" : "2px solid transparent", padding: "8px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer", borderRadius: "6px 6px 0 0", marginBottom: -1, transition: "all 0.15s" }),
    phaseTab: (active, color) => ({ background: active ? `${color}18` : "#0F172A", color: active ? color : "#475569", border: `1px solid ${active ? color + "55" : "#1E293B"}`, borderRadius: 8, padding: "7px 11px", fontSize: 11, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 5, whiteSpace: "nowrap", transition: "all 0.15s" }),
    card: (done, expanded, color) => ({ background: done ? "#051A0E" : expanded ? "#0D1829" : "#0D1117", border: `1px solid ${done ? "#14532D" : expanded ? color + "55" : "#1E293B"}`, borderRadius: 10, marginBottom: 7, overflow: "hidden", transition: "border 0.2s, background 0.2s" }),
    dayHead: { display: "flex", alignItems: "center", padding: "13px 14px", cursor: "pointer", gap: 10 },
    check: (done) => ({ width: 20, height: 20, borderRadius: "50%", flexShrink: 0, background: done ? "#16A34A" : "transparent", border: `2px solid ${done ? "#16A34A" : "#334155"}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 11, color: "#fff", fontWeight: 700, transition: "all 0.2s", userSelect: "none" }),
    meta: { fontSize: 11, color: "#475569", fontWeight: 500 },
    title: (done, color) => ({ fontSize: 13, fontWeight: 700, color: done ? "#4ADE80" : "#F1F5F9", marginTop: 2 }),
    expanded: { borderTop: "1px solid #1E293B", padding: "16px 14px" },
    goalBox: (color) => ({ background: `${color}0D`, border: `1px solid ${color}30`, borderRadius: 8, padding: "10px 12px", marginBottom: 14, fontSize: 13, color: "#CBD5E1", lineHeight: 1.5 }),
    label: { fontSize: 10, fontWeight: 700, color: "#475569", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 7, display: "block" },
    taskRow: { display: "flex", gap: 8, marginBottom: 7, alignItems: "flex-start" },
    arrow: (color) => ({ color, fontSize: 12, marginTop: 2, flexShrink: 0, fontWeight: 700 }),
    infoBox: (bg, border, textColor) => ({ background: bg, border: `1px solid ${border}`, borderRadius: 8, padding: "10px 12px", marginBottom: 8, display: "flex", gap: 9, alignItems: "flex-start" }),
    infoLabel: (c) => ({ fontSize: 10, color: c, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 3, display: "block" }),
    infoText: { fontSize: 13, color: "#CBD5E1", lineHeight: 1.5, margin: 0 },
    badge: (bg, color) => ({ background: bg, color, fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 4, flexShrink: 0 }),
  };

  return (
    <div style={s.wrap}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
      <h1 style={s.h1}>🎮 Full-Stack Game Platform</h1>
      <p style={s.sub}>June 2 → July 31 · 60 days · 4–5 hrs/day · 7 days/week</p>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
        <span style={{ fontSize: 11, color: "#475569" }}>Overall progress</span>
        <span style={{ fontSize: 11, color: "#38BDF8", fontWeight: 700 }}>{doneCount}/{totalDays} days · {pct}%</span>
      </div>
      <div style={s.barBg}><div style={s.bar(pct, "#38BDF8")} /></div>
      <div style={{ marginBottom: 22 }} />

      {/* View Tabs */}
      <div style={s.tabs}>
        {["roadmap", "stack"].map(v => (
          <button key={v} style={s.tab(view === v)} onClick={() => setView(v)}>
            {v === "roadmap" ? "📅 Day-by-Day Roadmap" : "🛠️ Tech Stack"}
          </button>
        ))}
      </div>

      {view === "stack" && (
        <div>
          <p style={{ fontSize: 13, color: "#64748B", margin: "0 0 16px" }}>Every tool chosen for industry relevance, interview value, and future scalability.</p>
          {STACK.map(t => (
            <div key={t.name} style={{ background: "#0D1117", border: "1px solid #1E293B", borderRadius: 10, padding: "14px 16px", marginBottom: 8, display: "flex", gap: 14, alignItems: "flex-start" }}>
              <div style={{ width: 4, borderRadius: 99, background: t.color, alignSelf: "stretch", flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 14, fontWeight: 800, color: t.color }}>{t.name}</span>
                  <span style={{ fontSize: 11, color: "#475569", background: "#1E293B", padding: "2px 7px", borderRadius: 4 }}>{t.role}</span>
                </div>
                <p style={{ margin: 0, fontSize: 13, color: "#94A3B8", lineHeight: 1.5 }}>{t.why}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {view === "roadmap" && (
        <>
          {/* Phase Tabs */}
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 18 }}>
            {PHASES.map((p, i) => {
              const done = p.days.filter(d => completed[`d${d.day}`]).length;
              return (
                <button key={p.id} style={s.phaseTab(activePhase === i, p.color)} onClick={() => { setActivePhase(i); setExpandedDay(null); }}>
                  <span>{p.emoji}</span>
                  <span>{p.name}</span>
                  <span style={{ background: activePhase === i ? `${p.color}30` : "#1E293B", color: activePhase === i ? p.color : "#475569", borderRadius: 99, padding: "1px 6px", fontSize: 10, fontWeight: 700 }}>{done}/{p.days.length}</span>
                </button>
              );
            })}
          </div>

          {/* Phase Header */}
          <div style={{ background: `${phase.glow}`, border: `1px solid ${phase.color}33`, borderRadius: 12, padding: "14px 16px", marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <span style={{ fontSize: 22 }}>{phase.emoji}</span>
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, color: "#F8FAFC" }}>Phase {phase.id}: {phase.name}</div>
                <div style={{ fontSize: 12, color: "#64748B" }}>{phase.dateRange}</div>
              </div>
            </div>
            <div style={{ background: "#080C14", borderRadius: 8, padding: "9px 12px" }}>
              <span style={{ fontSize: 10, color: "#475569", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em" }}>End deliverable: </span>
              <span style={{ fontSize: 13, color: "#CBD5E1" }}>{phase.deliverable}</span>
            </div>
            {/* Phase progress bar */}
            <div style={{ marginTop: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 10, color: "#475569" }}>Phase progress</span>
                <span style={{ fontSize: 10, color: phase.color, fontWeight: 700 }}>
                  {phase.days.filter(d => completed[`d${d.day}`]).length}/{phase.days.length} days
                </span>
              </div>
              <div style={{ ...s.barBg, height: 4 }}>
                <div style={s.bar((phase.days.filter(d => completed[`d${d.day}`]).length / phase.days.length) * 100, phase.color)} />
              </div>
            </div>
          </div>

          {/* Days */}
          {phase.days.map(day => {
            const key = `d${day.day}`;
            const done = !!completed[key];
            const expanded = expandedDay === key;
            return (
              <div key={key} style={s.card(done, expanded, phase.color)}>
                <div style={s.dayHead} onClick={() => setExpandedDay(expanded ? null : key)}>
                  <div
                    style={s.check(done)}
                    onClick={e => { e.stopPropagation(); toggleDay(key); }}
                    title="Mark complete"
                  >{done ? "✓" : ""}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 7, flexWrap: "wrap" }}>
                      <span style={s.meta}>Day {day.day} · {day.date}</span>
                      {day.linkedin && <span style={s.badge("#1E3A5F", "#93C5FD")}>📢 LinkedIn Post</span>}
                    </div>
                    <div style={s.title(done, phase.color)}>{day.title}</div>
                  </div>
                  <span style={{ color: "#334155", fontSize: 11, flexShrink: 0 }}>{expanded ? "▲" : "▼"}</span>
                </div>

                {expanded && (
                  <div style={s.expanded}>
                    <div style={s.goalBox(phase.color)}>
                      <span style={{ fontSize: 10, color: phase.color, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em" }}>Today's goal — </span>
                      {day.goal}
                    </div>

                    <span style={s.label}>Tasks</span>
                    {day.tasks.map((t, i) => (
                      <div key={i} style={s.taskRow}>
                        <span style={s.arrow(phase.color)}>→</span>
                        <span style={{ fontSize: 13, color: "#CBD5E1", lineHeight: 1.55 }}>{t}</span>
                      </div>
                    ))}

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 14 }}>
                      <div style={s.infoBox("#0A0F1A", "#1E293B", "#94A3B8")}>
                        <span style={{ fontSize: 16 }}>⏱️</span>
                        <div>
                          <span style={s.infoLabel("#475569")}>Time split</span>
                          <p style={{ ...s.infoText, fontSize: 12 }}>{day.time}</p>
                        </div>
                      </div>
                      {day.resource.url ? (
                        <div style={s.infoBox("#0A0F1A", "#1E293B", "#94A3B8")}>
                          <span style={{ fontSize: 16 }}>📺</span>
                          <div>
                            <span style={s.infoLabel("#475569")}>Free resource</span>
                            <a href={day.resource.url} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: "#60A5FA", textDecoration: "none", lineHeight: 1.4, display: "block" }}>{day.resource.title}</a>
                          </div>
                        </div>
                      ) : (
                        <div style={s.infoBox("#0A0F1A", "#1E293B", "#94A3B8")}>
                          <span style={{ fontSize: 16 }}>📺</span>
                          <div><span style={s.infoLabel("#475569")}>Resource</span><p style={{ ...s.infoText, fontSize: 12 }}>Review session — no new video today</p></div>
                        </div>
                      )}
                    </div>

                    <div style={{ ...s.infoBox("#1A0D3A", "#4C1D95", "#A78BFA"), marginTop: 8 }}>
                      <span style={{ fontSize: 16 }}>🎯</span>
                      <div>
                        <span style={s.infoLabel("#7C3AED")}>Interview concept</span>
                        <p style={{ ...s.infoText, color: "#C4B5FD" }}>{day.concept}</p>
                      </div>
                    </div>

                    {day.linkedin && (
                      <div style={{ ...s.infoBox("#0F1F3D", "#1D4ED8", "#BFDBFE"), marginTop: 8 }}>
                        <span style={{ fontSize: 16 }}>📢</span>
                        <p style={{ ...s.infoText, color: "#BFDBFE" }}>LinkedIn post day — share what you built this week and explain the key technical concept. Your future employer might read this.</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </>
      )}
    </div>
  );
}