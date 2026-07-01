# ⚡ Vibe Coding Playground

A premium, interactive developer workspace inspired by Cursor AI, ChatGPT, Claude, and GitHub Copilot. It simulates an autonomous multi-agent software development sandbox that converts plain-text or voice prompt instructions into functional, responsive web interfaces.

---

## 🚀 Key Features

* **Multi-Agent Orchestration**: Watch a collaborative pipeline of specialized agents (Planner, Researcher, Designer, Coder, Reviewer, and Deployer) run step-by-step to execute your request.
* **Interactive Code Playground**: Stream generated code in real-time inside a monospaced editor window with syntax-like coloring.
* **Interactive Live Preview**: Preview the generated components in a sandboxed card widget. Includes full form inputs, validation triggers, and responsive layouts.
* **Log Console Terminal**: Watch terminal simulation logs scroll in real-time as tasks progress.
* **Prompt Library & History**: Save prompt templates in local storage, copy prompts to your clipboard, or run preset layouts (e.g. SaaS Analytics Dashboard, Login Widget) immediately.
* **Dual Theme Responsive UI**: Fully optimized SaaS dashboard adapting instantly to Light Mode and Dark Mode layouts.

---

## 📊 Agent Collaboration Pipeline

Below is the workflow showing how a prompt is processed by the team of autonomous agents:

```mermaid
graph TD
    A["👤 User Input (Prompt / Voice)"] --> B["📝 Planner Agent"]
    B -->|Deconstructs requirements| C["🔍 Research Agent"]
    C -->|Gathers context & packages| D["🎨 UI Designer Agent"]
    D -->|Creates layout & tokens| E["💻 Coding Agent"]
    E -->|Writes React/TSX component| F["✅ Reviewer Agent"]
    F -->|Lints and audits code| G["🚀 Deployer Agent"]
    G -->|Compiles & publishes preview| H["✨ Complete (Interactive App Ready)"]

    style A fill:#6366F1,stroke:#4F46E5,stroke-width:2px,color:#fff
    style B fill:#3B82F6,stroke:#2563EB,stroke-width:2px,color:#fff
    style C fill:#22D3EE,stroke:#0891B2,stroke-width:2px,color:#000
    style D fill:#EC4899,stroke:#DB2777,stroke-width:2px,color:#fff
    style E fill:#8B5CF6,stroke:#7C3AED,stroke-width:2px,color:#fff
    style F fill:#10B981,stroke:#059669,stroke-width:2px,color:#fff
    style G fill:#14B8A6,stroke:#0D9488,stroke-width:2px,color:#fff
    style H fill:#10B981,stroke:#059669,stroke-width:2px,color:#fff
```

---

## 🛠️ Technology Stack

* **Core**: [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
* **Build System**: [Vite](https://vite.dev/)
* **Styling**: [Tailwind CSS](https://tailwindcss.com/)
* **Animations**: [Framer Motion](https://www.framer.com/motion/)
* **Icons**: [Lucide React](https://lucide.dev/)

---

## 💻 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### Installation

1. Clone or download this project.
2. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally

To run the development server with Hot Module Replacement (HMR):
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### Production Build

To compile a production bundle:
```bash
npm run build
```
This builds static assets into the `dist/` directory.
