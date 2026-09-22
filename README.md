# MDForge

A client-side Markdown publishing workbench for writing, previewing, and exporting documents to print-ready PDF, standalone HTML, and clean Markdown with zero server dependencies.

---

## Overview

MDForge provides an integrated document workspace designed for developers, researchers, and technical writers:

- **Dashboard (`/`):** Template library, draft recovery, and document output overview.
- **Editor Workbench (`/editor`):** Split-pane workspace with synchronized bidirectional scrolling, syntax highlighting, live mathematical typesetting, and diagram rendering.
- **Export Engine:** Native browser PDF generation with custom pagination controls, standalone single-file HTML export, and raw Markdown download.

---

## Features

- **Synchronized Dual-Pane Editor:** Split view with CodeMirror and live rendering, featuring optional bidirectional scroll synchronization.
- **Print-Optimized PDF Export:** Generates vector PDFs using native browser print styles with configurable paper sizes (A4, US Letter), margin presets (Normal, Compact, Wide), and heading orphan prevention.
- **Standalone HTML Export:** Bundles HTML, GitHub Markdown styles, and KaTeX assets into a single self-contained file with DOMPurify sanitization.
- **Mathematical Typesetting:** LaTeX math support via KaTeX for inline (`$...$`) and block (`$$...$$`) formulas.
- **Diagrams-as-Code:** Dynamic rendering of flowcharts, sequence diagrams, and architecture graphs using Mermaid.js.
- **Starter Templates:** Built-in templates for Technical Specifications, Academic Papers, Resumes, and Meeting Notes.
- **Client-Side Privacy:** All documents and preferences are stored locally in `localStorage` without tracking or server uploads.

---

## Project Structure

```text
src/
├── app/
│   ├── layout.tsx             # Root layout and theme initialization
│   ├── page.tsx               # Dashboard with draft manager and template gallery
│   ├── editor/
│   │   └── page.tsx           # Main split-pane editor workbench
│   └── globals.css            # Tailwind CSS and print layout rules
├── components/
│   ├── dashboard-*.tsx        # Dashboard sections (Hero, Draft, Templates, Formats)
│   ├── editor.tsx             # CodeMirror editor wrapper
│   ├── preview.tsx            # Live Markdown preview pane with Mermaid support
│   ├── split-pane.tsx         # Resizable dual-pane container
│   ├── export-modal.tsx       # Export configuration dialog
│   └── header.tsx             # Workbench toolbar and navigation
├── lib/
│   ├── markdown.ts            # Markdown-it parser, KaTeX math, and highlight.js
│   ├── exporter.ts            # PDF print trigger and standalone HTML generator
│   ├── templates.ts           # Starter templates configuration
│   └── default-markdown.ts    # Default demo document content
└── types/                     # Shared TypeScript type definitions
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- [pnpm](https://pnpm.io/) (`pnpm@11.18.0` recommended)

### Installation

```bash
git clone https://github.com/your-username/markdown-to-pdf.git mdforge
cd mdforge
pnpm install
```

### Development

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
pnpm build
pnpm start
```

---

## Exporting Documents

From the editor workbench, open the **Export** dialog to choose an output target:

1. **Print-Ready PDF:**
   - Choose paper size (**A4** or **US Letter**).
   - Select margin preset (**Normal**, **Compact**, or **Wide**).
   - Set page orientation (**Portrait** or **Landscape**).
   - Click **Forge PDF** to trigger the browser's native print engine.
2. **Standalone HTML:**
   - Downloads a self-contained `.html` document with bundled styling and sanitized markup for offline viewing.
3. **Raw Markdown:**
   - Downloads the `.md` file with custom naming.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19
- **Styling:** Tailwind CSS v4
- **Editor:** CodeMirror 6 (`@uiw/react-codemirror`)
- **Markdown Processing:** markdown-it, markdown-it-texmath, highlight.js, DOMPurify
- **Math & Diagrams:** KaTeX, Mermaid.js
- **Icons:** Lucide React
- **Package Manager:** pnpm

---

## License

MIT
