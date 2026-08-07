export const DEFAULT_MARKDOWN = `# Markdown to PDF Live Editor

Welcome! Type or paste your **Markdown** content here and watch the live preview on the right.

## Checklist

- [x] Headings, lists, and tables
- [x] Syntax-highlighted code
- [x] Mermaid diagrams
- [x] LaTeX / KaTeX math
- [ ] Your document next

---

## Code

\`\`\`javascript
function hello(name) {
  return \`Hello, \${name}!\`;
}
\`\`\`

---

## Math Equations (KaTeX)

Inline math formula: $a^2 + b^2 = c^2$

Block math equation:

$$
\\int_{0}^{\\infty} e^{-x^2} dx = \\frac{\\sqrt{\\pi}}{2}
$$

---

## Mermaid Diagram

\`\`\`mermaid
flowchart LR
  A[Raw Markdown] --> B[markdown-it Parser]
  B --> C[Live HTML Preview]
  C --> D[Export PDF]
\`\`\`

---

## Tables

| Feature | Support | Engine |
| :--- | :---: | :--- |
| Live Preview | Instant | markdown-it |
| PDF Export | Native | Browser Print |
| Code Highlight | Yes | highlight.js |
| Math Equations | Yes | KaTeX |

> **Tip**: Click the **Export PDF** button at the top toolbar to print or save your document as a clean PDF without UI chrome!
`;
