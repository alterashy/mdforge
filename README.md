# MDForge

**Markdown, ready for print.** A local Markdown publishing workbench for writing, previewing, and exporting documents to crisp PDF, standalone HTML, and clean Markdown right in your browser with zero server uploads.

![MDForge Dashboard Preview](./snapshot/01-dashboard-hero-light.png)

## Features

- **Synchronized Split Pane Editor:** CodeMirror 6 with VS Code syntax highlighting alongside a live A4 preview pane and optional bidirectional scroll sync.
- **Print Optimized PDF Export:** Vector PDF output through native browser print styles with configurable paper sizes (**A4**, **US Letter**), margin presets (**Compact**, **Normal**, **Wide**), and orphan heading prevention.
- **Standalone HTML Export:** Bundles rendered HTML, GitHub Markdown styles, and KaTeX styling into a single offline `.html` file sanitized with DOMPurify.
- **LaTeX Math Typesetting:** Fast inline (`$...$`) and block (`$$...$$`) mathematical formulas powered by KaTeX.
- **Diagrams as Code:** Live Mermaid.js rendering for flowcharts, sequence diagrams, state machines, and architecture graphs as crisp vector SVGs.
- **Starter Templates:** Built in templates for Blank Documents, Technical Specifications, Academic Papers, Professional Resumes, and Meeting Notes.
- **Light & Dark Themes:** Editorial foundry theme for both writing and browsing, while keeping print output forced to clean light paper.
- **100% Local & Private:** Parsing, sanitization, autosave, and exports run locally in your browser via `localStorage` with zero tracking or cloud uploads.

## Export Formats

Open **Options** in the editor toolbar to configure and export your document:

| Format    | Output             | Highlights                                                                  |
| :-------- | :----------------- | :-------------------------------------------------------------------------- |
| **.PDF**  | Vector `.pdf`      | A4 & US Letter, Compact / Normal / Wide margins, clean page breaks          |
| **.HTML** | Standalone `.html` | Bundled inline CSS, zero external runtime dependencies, DOMPurify sanitized |
| **.MD**   | Raw Markdown `.md` | GitHub Flavored Markdown (GFM), KaTeX & Mermaid blocks preserved            |

## Getting Started

### Prerequisites

- Node.js 18+
- [pnpm](https://pnpm.io/) (`pnpm@11.18.0` recommended)

### Installation

```bash
git clone https://github.com/alterashy/markdown-to-pdf.git mdforge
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

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4
- **Editor:** CodeMirror 6 (`@uiw/react-codemirror`, `@uiw/codemirror-theme-vscode`)
- **Markdown & Security:** `markdown-it`, `markdown-it-texmath`, `highlight.js`, `DOMPurify`
- **Math & Diagrams:** KaTeX, Mermaid.js
- **Icons:** Remix Icon, Lucide React
- **Package Manager:** pnpm

## Project Structure

```text
src/
├── app/
│   ├── layout.tsx             # Root layout and theme initialization
│   ├── page.tsx               # Dashboard (hero, draft recovery, templates, formats, features)
│   ├── editor/
│   │   └── page.tsx           # Main split pane editor workbench
│   └── globals.css            # Tailwind CSS and print layout rules
├── components/
│   ├── dashboard-*.tsx        # Dashboard sections (header, hero, draft, templates, formats, features, footer)
│   ├── editor.tsx             # CodeMirror 6 editor wrapper
│   ├── preview.tsx            # Live A4 Markdown preview with Mermaid rendering
│   ├── split-pane.tsx         # Resizable dual pane container
│   ├── export-modal.tsx       # Export configuration dialog (PDF, HTML, .MD)
│   └── header.tsx             # Editor workbench toolbar
├── lib/
│   ├── markdown.ts            # markdown-it parser, KaTeX math, highlight.js
│   ├── exporter.ts            # Print PDF trigger, standalone HTML & Markdown downloads
│   ├── templates.ts           # Starter templates library
│   └── default-markdown.ts    # Default demo document
└── types/                     # Shared TypeScript definitions
```

## License

MIT
