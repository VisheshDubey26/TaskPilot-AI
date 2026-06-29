# TaskPilot AI — Advanced Cognitive Productivity Workspace
An advanced, elite-tier academic scheduling, focus, and career readiness dashboard engineered with React, Express, and server-side Google Gemini AI orchestration. 

This companion utilizes cognitive parsing models to prioritize high-risk deadlines, defend mental stamina through interactive Pomodoro focus shields, track long-term academic targets, and build professional development vaults.

---

## 🛠️ The Tech Stack

### 1. Frontend Architecture
* **React 18 & TypeScript**: Robust, strictly-typed functional programming model with declarative hooks and local storage synchronization.
* **Vite**: Premium frontend build tool configuration providing fast cold-starts and hot-module compiling.
* **Tailwind CSS**: Modern utility-first stylesheet methodology powering responsive dark/light color schemes, layouts, and custom grid hierarchies.
* **Motion (`motion/react`)**: High-performance layout animations, micro-interactions, fade-in route transitions, and responsive modal sweeps.
* **Lucide React (`lucide-react`)**: Clean, standardized vector icons applied for high-fidelity interactive elements.
* **Recharts & D3**: Analytical data dashboards providing dynamic representations of cognitive work limits, habit cycles, and priority scatter-plots.

### 2. Backend Infrastructure
* **Node.js & Express**: Secure full-stack server backend. Handles internal API routes, proxying Gemini connections securely to keep developer keys hidden from client telemetry.
* **TSX & ESBuild Integration**: Direct TypeScript execution in local development, compiling in production to a single self-contained CommonJS block (`dist/server.cjs`) using `esbuild` for instant container deployment.
* **Nginx Reverse Proxy**: Automatic ingress layer routing externally accessed ports securely to standard container networks on port `3000`.

### 3. Database & Local Storage Engine
* **Pristine Local Sandbox Isolation**: Secure, per-account isolated data partitions (`localStorage`) scoped under dynamic namespaces (`taskpilot_${email}_...`).
* **Zero-State Onboarding**: Every newly created user begins with a pristine, 100% fresh canvas:
  * **0 Days active streak**
  * **0% initial Productivity Index**
  * **0 active XP/Coins** (rewards increment purely on task completion and habit compliance).
* **Super-User Host Console**: Exclusive administrative override console locked to host email (`vk.dubey2607@gmail.com`) to alter coins, inject critical task patches, broadcast global banner messages, and view real-time API logs.

### 4. Google Technology Integrations
* **Google Gemini Pro Model Integration**: Deep intelligence layer processing natural language commands into actionable strategic nodes.
* **Official Google GenAI SDK (`@google/genai`)**: Next-generation TypeScript SDK interacting directly with server-side endpoints through `process.env.GEMINI_API_KEY`.
* **Advanced AI Features**:
  * **Gemini Cognitive Parser**: Translates unstructured thoughts (e.g. *"Biology essay due tomorrow, super hard"*) into structural task modules with estimated duration profiles, subtask structures, required skills, and risk reasonings.
  * **Gemini AI Recovery Scheduler**: Evaluates active task arrays, identifies high-stress bottlenecks, and outputs actionable, itemized recovery queues.
  * **Gemini AI Chat Mentorship**: Chat coach responding to student prompts with context-aware advice referencing current database states and milestone items.

---

## 📂 Project Directory Map

```text
├── metadata.json           # Application configurations and permissions
├── server.ts               # Core full-stack Express server and Vite middlewares
├── vite.config.ts          # Frontend compiling rules and plugins
├── package.json            # NPM script commands, server entry points, and dependencies
├── src/
│   ├── main.tsx            # DOM initialization entry point
│   ├── App.tsx             # Main client shell (session gate, navigation structure, tabs control)
│   ├── types.ts            # Common data schemas, type interfaces, and enums
│   ├── index.css           # Global stylesheets, font definitions, and Tailwind utilities
│   └── components/         # Modular feature components
│       ├── Dashboard.tsx   # Visual grid, Recharts statistics, daily challenges
│       ├── AIScheduler.tsx # Tasks database, urgency matrices, quick-parsing engine
│       ├── AIPomodoro.tsx  # Dynamic Pomodoro focus timer with synth audio loops
│       ├── GoalTracker.tsx # Strategic goals manager and habit streak calendars
│       ├── AIChatCoach.tsx # Interactive AI mentor with prompt suggestions
│       ├── CareerVault.tsx # Placement readiness, notes, and skill portfolios
│       └── AdminPanel.tsx  # Super-user override control desk
```

---

## ⚙️ Development and Compilation Setup

### 1. Requirements
Ensure you have **Node.js v18+** and a valid Google **Gemini API Key** configured in your environment.

### 2. Environment Variables
Create a `.env` file in the root based on `.env.example`:
```env
GEMINI_API_KEY=your_gemini_api_key_here
NODE_ENV=development
```

### 3. Executable Script Runs
* **Install Dependencies**:
  ```bash
  npm install
  ```
* **Launch Local Live Server**:
  ```bash
  npm run dev
  ```
  *(Launches high-fidelity dev server binding on http://localhost:3000)*
* **Lint Check Verification**:
  ```bash
  npm run lint
  ```
* **Bundle Production Build**:
  ```bash
  npm run build
  ```
  *(Packages frontend components into `/dist` and bundles server-side TS into `/dist/server.cjs`)*
* **Production Run**:
  ```bash
  npm run start
  ```

---

## 🔒 Security & Performance Guidelines
1. **Never expose the Gemini API Key**: All model queries are proxy-routed through `/api/*` Express routers.
2. **Infinite Loop Prevention**: React component triggers and `useEffect` hooks check state differences using primitive state keys, keeping UI re-render events clean.
3. **Fluid Layout Architecture**: Uses fluid Tailwind percentage grids combined with responsive breakpoints (`sm:`, `md:`, `lg:`) to adjust display blocks elegantly between mobile viewports and large multi-column monitors.
