# SiddhantPortfolio 

Welcome to the **Siddhant Dhende Digital Twin & Process Systems Portfolio**. This premium, high-fidelity portfolio website is custom-engineered using Next.js (App Router, Turbopack), Framer Motion, GSAP, and TailwindCSS, creating a beautiful and highly interactive experience that showcases senior-level process engineering megaprojects, simulation telemetry, and digital twins.

---

## ✨ Design & Visual Features

- **Digital Twin Simulation UI:** Interactive, fully functional canvas modeling and visual pipelines representing real-world chemical engineering processes.
- **Glassmorphism Theme System:** Sleek, Apple-inspired layout bounds with responsive theme toggling (Dark/Light Mode) featuring smooth View Transitions API integration.
- **Draggable Sticker Telemetry:** An interactive contact playground featuring physical, draggable vector badges with dynamic rotators.
- **Responsive Fluid Parallax:** GSAP ScrollTrigger-driven animations that move fluidly on both desktop and mobile viewports with no locking or performance jank.
- **Micro-interactions:** Custom kinetic text reveals, high-frequency signal node pulse animations, and animated metric counters.

---

## 🛠️ Technology Stack

- **Framework:** Next.js (React 19)
- **Styling:** TailwindCSS
- **Animations:** GSAP (ScrollTrigger, Contexts), Framer Motion, Anime.js
- **Icons:** Lucide React
- **Validation:** Strict TypeScript with complete ESLint alignment

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18.x or later)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/GAMER-SATU/SiddhantPortfolio.git
   cd SiddhantPortfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the local development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to view the digital twin.

### Production Optimization & Build

To compile a highly optimized static production bundle:
```bash
npm run build
npm run start
```

---

## 🔒 Security & Code Quality

- **Tabnabbing Protection:** All external links utilize `noopener noreferrer` parameters to secure cross-origin launches.
- **Accessibility Outline:** Strictly nested HTML5 heading hierarchy (`h1` -> `h2` -> `h3`) with explicit ARIA label descriptions.
- **Hydration Safe:** Robust state initialization avoiding client-side layout flashes or hydration mismatches.
