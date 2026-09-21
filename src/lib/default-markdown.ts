export const DEFAULT_MARKDOWN = `# [MD] MDForge — Developer Publishing Workbench

Welcome to **MDForge**, the browser-native workbench to transform plain Markdown into print-ready PDFs, self-contained HTML documents, and presentation assets.

## Core Capabilities

- [x] **Live Dual-Pane Editor:** Real-time synchronized preview powered by \`markdown-it\` & \`CodeMirror\`
- [x] **Print-Optimized PDF:** Clean page breaks, zero UI chrome, native A4/Letter rendering
- [x] **Multi-Target Exporter:** PDF, standalone styled HTML, raw \`.md\`, and upcoming formats
- [x] **LaTeX / KaTeX Math:** Complete inline & block formula rendering
- [x] **Mermaid Flowcharts:** Diagram-as-code rendered on the fly
- [x] **Privacy-First:** 100% client-side execution — your documents never leave your browser

---

## Technical Architecture

\`\`\`mermaid
flowchart LR
  MD[Raw Markdown Input] --> Engine[MDForge Engine]
  Engine --> AST[markdown-it + Plugins]
  AST --> KaTeX[KaTeX Math Engine]
  AST --> Mermaid[Mermaid Diagram Renderer]
  KaTeX --> Target{Export Modal}
  Mermaid --> Target
  Target -->|Print CSS| PDF[PDF Document]
  Target -->|Self-Contained| HTML[Styled HTML]
  Target -->|Raw Source| Markdown[MD Source]
  Target -.->|Roadmap| Slides[Presentation Slides]
  Target -.->|Roadmap| DOCX[Word DOCX]
\`\`\`

---

## Code Highlighting

\`\`\`typescript
interface ForgeConfig {
  format: "pdf" | "html" | "md" | "slides";
  paperSize: "A4" | "Letter";
  margins: "normal" | "compact" | "wide";
  theme: "developer-dark" | "minimal-light";
}

export function forgeDocument(input: string, config: ForgeConfig): void {
  console.log(\`Forging \${config.format.toUpperCase()} with \${config.paperSize} layout...\`);
}
\`\`\`

---

## Mathematical Typesetting (KaTeX)

Gaussian normal distribution integral:

$$
\\int_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}
$$

Inline notation: Euler's identity is $e^{i\\pi} + 1 = 0$, and standard Pythagorean theorem is $a^2 + b^2 = c^2$.

---

## Publishing Matrix

| Format | Target Use Case | Status |
| :--- | :--- | :---: |
| **PDF** | Reports, Specs, Resumes, Invoices | **Active** |
| **HTML** | Standalone web pages, offline docs | **Active** |
| **Markdown** | Source backups, VCS commits | **Active** |
| **Slides** | Technical talks, developer decks | *Roadmap* |
| **DOCX** | Enterprise sharing & Word collaboration | *Roadmap* |

> **Pro-Tip:** Click the **Forge Document** button in the top right to customize your document title, select your output format, and export your work.
`;
