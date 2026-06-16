# LaunchPad AI | Startup Idea Validation Platform

LaunchPad AI is a premium Single Page Application (SPA) designed to validate, pressure-test, and score startup concepts across multiple core dimensions before writing code. By inverting assumptions into quantifiable metrics, LaunchPad AI helps founders, accelerators, and pre-seed investors calibrate market-fit probability and operational scalability.

---

## 🚀 Key Features

* **Real-Time Scoring Engine**: Instantly computes business viability, market opportunities, and operational risks as the user types.
* **SaaS Results Dashboard**: Displays Success Probability gauges, Overall Startup Score verdicts, circular progress dials, and forecast ratings.
* **Persistent Wizard State**: Integrates global state persistence via the React Context API. Users can navigate freely between pages without losing form data or calculations.
* **Dynamic SWOT Analyzer**: Generates a custom SWOT matrix (Strengths, Weaknesses, Opportunities, Threats) tailored directly to the startup evaluation results.
* **Detailed Market Insights**: Dynamically structures strategic pivot advice, geographical market expansion blueprints, and competitive positioning suggestions.
* **Route Guard & Security**: Protects access to results dashboards, redirecting unauthorized navigations back to `/validate` with active warning alerts.
* **Aesthetic Polish**: Built with standard glassmorphism elements, dynamic light/dark mode triggers, Framer Motion fade-slide transitions, and responsive drawers.
* **Error Interception**: Implements a global React Error Boundary layout to prevent application freezes and support instant workspace recoveries.

---

## 🛠️ Technology Stack

* **Core Framework**: React 19 + Vite 8
* **Styling & Layout**: CSS & Tailwind CSS v4 (incorporating glassmorphism panels, mesh gradients, and HSL palettes)
* **Client-Side Routing**: React Router DOM v7
* **Animations**: Framer Motion
* **Icon Assets**: Lucide React
* **Logic Modules**: Pure TypeScript engines (`scoreEngine.ts`, `riskEngine.ts`, `analyticsEngine.ts`)

---

## 📂 Folder Structure

```text
startup/
├── dist/                  # Compiled production bundles
├── public/                # Static public assets (Favicons, OG Previews)
├── src/
│   ├── components/        # Reusable UI widgets
│   │   ├── navigation/    # TopNavbar, Sidebar, and Breadcrumbs
│   │   ├── ErrorBoundary  # React Error Boundary handler
│   │   ├── FormComponents # Validated input blocks
│   │   └── GlassCard      # Glassmorphic card styling panel
│   ├── contexts/          # StartupContext global state manager
│   ├── hooks/             # Custom React Hooks
│   │   ├── useFormValidation.js
│   │   └── useStartupAnalytics.js
│   ├── layouts/           # MainLayout and DashboardLayout
│   ├── pages/             # Route pages (Home, Validation, Results, Insights, About, NotFound)
│   ├── routes/            # AppRouter definitions and ProtectedRoutes guard
│   ├── utils/             # Heuristic engines and validation rules
│   │   ├── scoreEngine.ts
│   │   ├── riskEngine.ts
│   │   ├── analyticsEngine.ts
│   │   └── validationRules.js
│   ├── App.jsx            # React root component wrapper
│   ├── index.css          # CSS styles & Tailwind directives
│   └── main.jsx           # Entry mount node
├── index.html             # HTML layout template with SEO tags
├── package.json           # Scripts and dependency list
├── vite.config.js         # Bundler configs
└── README.md              # Project documentation
```

---

## 📦 Installation Guide

### Prerequisites
* Node.js (v18.0.0 or higher)
* npm (v9.0.0 or higher)

### Setup Steps
1. **Clone the repository** and navigate to the root directory:
   ```bash
   cd startup
   ```

2. **Install all dependencies** (including Framer Motion and React Router DOM):
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser to interact with the platform.

4. **Compile the production bundles**:
   ```bash
   npm run build
   ```
   Confirm that all split lazy chunks compile into the `/dist` output directory cleanly.

---

## 📊 Validation Weight System

Validation metrics are divided across 6 core intelligence dimensions totaling a maximum of 100 points:
1. **Problem Validation (20%)**: Length of statement, impact explanation depth, and competitor uniqueness.
2. **Market Opportunity (20%)**: Target audience completeness, segment size classification, and reach range.
3. **Competitive Advantage (15%)**: Density mapping ratios.
4. **Revenue Model (15%)**: Margins, payback period vs budget, and absolute monthly projections.
5. **Scalability Index (15%)**: Digital operation, automations, and tech reliance.
6. **Team Strength Index (15%)**: Founder experience credentials (80% weight) and core member count (20%).

---

## 🔮 Future Improvements

* **API Integrations**: Connect validation sliders to actual competitor scans using market crawl APIs.
* **Vector Embeddings**: Process problem statement strings through LLM embeddings to verify similarity against existing patent registries.
* **Full PDF Export**: Connect PDF buttons to client-side canvas render engines (`jsPDF` / `html2canvas`) for offline reports.
