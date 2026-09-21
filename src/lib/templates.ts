export interface Template {
  id: string;
  title: string;
  category: "General" | "Technical" | "Academic" | "Career" | "Productivity";
  description: string;
  icon: string;
  badge?: string;
  content: string;
}

export const TEMPLATES: Template[] = [
  {
    id: "blank",
    title: "Blank Document",
    category: "General",
    description: "Start fresh with a clean, unformatted markdown canvas.",
    icon: "FileText",
    content: `# Untitled Document

Start writing your markdown here...
`,
  },
  {
    id: "tech-spec",
    title: "Technical Specification",
    category: "Technical",
    description: "System design, API endpoints, architecture diagrams, and sequence flows.",
    icon: "Cpu",
    badge: "Mermaid Ready",
    content: `# System Architecture & Technical Specification

**Author:** Engineering Team  
**Status:** Draft / Review  
**Date:** March 2026  

---

## 1. Overview & Objectives

This document outlines the architecture for the event-driven publishing pipeline. The goal is to provide high-throughput document rendering with 99.99% availability and client-side privacy.

## 2. Architecture Diagram

The flow of document generation and layout calculation is depicted below:

\`\`\`mermaid
flowchart TD
    A[Markdown Source] --> B[Token Parser]
    B --> C[AST Generator]
    C --> D[KaTeX Math Engine]
    C --> E[Mermaid Diagram Renderer]
    C --> F[Highlight.js Code Highlighting]
    D --> G[DOM Sanitizer]
    E --> G
    F --> G
    G --> H[Print Layout Engine]
    H --> I[Vector PDF Output]
\`\`\`

## 3. Sequence Flow

\`\`\`mermaid
sequenceDiagram
    autonumber
    actor User as Developer
    participant UI as Workbench UI
    participant Parser as Markdown-IT Engine
    participant Exporter as PDF Engine

    User->>UI: Types Markdown & KaTeX
    UI->>Parser: Parse AST & Math tokens
    Parser-->>UI: Rendered Live Preview
    User->>UI: Click "Export PDF"
    UI->>Exporter: Trigger print stylesheet
    Exporter-->>User: High-Resolution PDF Download
\`\`\`

## 4. API Endpoints

\`\`\`json
{
  "service": "document-pipeline",
  "version": "v1.2.0",
  "features": {
    "katex": true,
    "mermaid": true,
    "pdf_print_parity": true
  }
}
\`\`\`

## 5. Security & Privacy
- **Zero Server Retention:** All documents are processed entirely in the browser memory.
- **Content Security:** Strict DOMPurify sanitation on all rendered markup.
`,
  },
  {
    id: "academic",
    title: "Academic & Scientific Paper",
    category: "Academic",
    description: "Formatted with KaTeX mathematical formulas, theorems, and bibliography.",
    icon: "GraduationCap",
    badge: "KaTeX Math",
    content: `# Deep Learning for Document Layout Analysis

**Author:** Alex Morgan, Ph.D.  
**Affiliation:** Department of Computer Science & AI  
**Contact:** \`alex.morgan@research-lab.org\`  

---

## Abstract

We present a fast, transformer-based approach for recognizing structured elements within complex technical documents. Our formulation achieves state-of-the-art results on standard typography benchmarks.

## 1. Introduction & Mathematical Formulation

Let the document representation be denoted as a set of token embeddings $\\mathcal{X} = \\{x_1, x_2, \\dots, x_N\\}$, where each $x_i \\in \\mathbb{R}^d$.

We define the attention score matrix $A$ over $N$ tokens as:

$$
A = \\text{softmax}\\left( \\frac{Q K^T}{\\sqrt{d_k}} \\right) V
$$

Where:
- $Q = X W_Q$ represents the Query projection.
- $K = X W_K$ represents the Key projection.
- $V = X W_V$ represents the Value projection.

### 1.1 Objective Function

The cross-entropy loss with regularized layout alignment $\\mathcal{L}_{align}$ is expressed by:

$$
\\mathcal{L}_{total} = -\\sum_{i=1}^{M} y_i \\log(\\hat{y}_i) + \\lambda \\int_{\\Omega} \\| \\nabla f(x) \\|^2 dx
$$

## 2. Experimental Results

| Model Variant | Precision (%) | Recall (%) | F1-Score | Latency (ms) |
| :--- | :--- | :--- | :--- | :--- |
| Baseline LayoutLM | 91.4 | 89.2 | 90.3 | 42.1 |
| ResNet + OCR | 88.7 | 86.5 | 87.6 | 68.4 |
| **Our Method (FastDoc)** | **96.2** | **95.8** | **96.0** | **14.2** |

## 3. Conclusion & Future Work

Our method significantly outperforms prior methods in latency and precision.
`,
  },
  {
    id: "resume",
    title: "Professional Resume / CV",
    category: "Career",
    description: "Clean single or two-page layout optimized for print and PDF export.",
    icon: "Briefcase",
    badge: "Print Optimized",
    content: `# Sarah Jenkins
**Staff Software Engineer & Cloud Architect**  
📍 San Francisco, CA | ✉️ sarah.jenkins@example.com | 🌐 github.com/sarahj | 📱 (555) 019-2834

---

## Professional Summary
Results-driven Software Engineer with 8+ years of experience architecting distributed systems, developer tools, and high-performance web applications. Proven track record leading engineering teams to deliver resilient cloud platforms at scale.

---

## Core Technical Skills
- **Languages:** TypeScript, JavaScript (ESNext), Go, Python, Rust, SQL
- **Frontend & UI:** React 19, Next.js, Tailwind CSS, WebAssembly, WebGL
- **Backend & Cloud:** Node.js, Docker, Kubernetes, AWS (Lambda, ECS, S3, DynamoDB), PostgreSQL
- **Tooling & Practices:** CI/CD (GitHub Actions), TDD, Microservices, Observability (OpenTelemetry)

---

## Work Experience

### **Staff Software Engineer** | Acme Cloud Technologies
*2022 – Present | San Francisco, CA*
- Architected a real-time collaborative document pipeline supporting 250k+ daily active users with sub-50ms latency.
- Reduced cloud compute and egress costs by 38% through intelligent client-side caching and WebAssembly compression.
- Mentored a team of 9 engineers across 3 time zones and established automated linting and continuous deployment best practices.

### **Senior Full-Stack Engineer** | Horizon Labs
*2019 – 2022 | Remote*
- Developed end-to-end PDF generation engine rendering complex vector charts and typography with zero visual degradation.
- Led migration of legacy monolith to containerized microservices on AWS EKS, improving deployment frequency from weekly to daily.

---

## Education

**B.S. in Computer Science** — University of California, Berkeley  
*Graduated Magna Cum Laude | 2015 – 2019*
`,
  },
  {
    id: "meeting-notes",
    title: "Meeting Notes & Action Items",
    category: "Productivity",
    description: "Structured agenda, key discussion points, decisions made, and follow-up tasks.",
    icon: "CheckSquare",
    content: `# Product Sprint Planning & Roadmap Review

**Date:** March 18, 2026  
**Attendees:** Product Management, Engineering Lead, UX Designer, QA Lead  
**Facilitator:** Alex  

---

## 🎯 Meeting Goals
1. Finalize Q2 roadmap deliverables.
2. Review PDF export rendering benchmarks.
3. Assign sprint backlog tickets.

---

## 💡 Key Discussion Points
- **Performance:** Live preview rendering currently takes under 8ms for 5,000-line markdown files.
- **Export Quality:** Print-parity styling ensures vector fonts and diagrams are razor sharp in A4 / Letter exports.
- **User Experience:** Dashboard provides quick access to recent drafts and starter templates.

---

## ✅ Decisions Made
- [x] Standardize on client-side markdown processing for maximum privacy.
- [x] Enable KaTeX and Mermaid.js plugins by default in the workbench.
- [x] Adopt A4 as the default print paper format with configurable Letter options.

---

## 📌 Action Items
- [ ] **Engineering:** Refine print stylesheet margin presets (*Assigned: David*)
- [ ] **Design:** Finalize dark/light contrast guidelines for high-DPI displays (*Assigned: Elena*)
- [ ] **QA:** Perform cross-browser print testing on Chromium, Firefox, and Safari (*Assigned: Marcus*)
`,
  },
];
