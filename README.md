# Markdown to PDF — Live Editor

A sleek, modern, web-based Markdown editor that provides real-time side-by-side previewing and clean, minimalist PDF exports. Built with Next.js and Tailwind CSS.

## Features

- **Live Preview:** Instant side-by-side rendering as you type.
- **Syntax Highlighting:** Full support for code blocks using `highlight.js`.
- **Math Equations:** LaTeX/KaTeX support for inline and block equations.
- **Mermaid Diagrams:** Create flowcharts and graphs directly in your Markdown.
- **GFM Support:** Full GitHub-Flavored Markdown formatting including tables, checklists, and strikethroughs.
- **Native PDF Export:** Clean, minimalist print stylesheets that strip out browser chrome and generate perfect A4 PDFs utilizing native browser printing.

## Getting Started

First, install dependencies:
```bash
pnpm install
```

Run the development server:
```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## PDF Export Tips

To get the cleanest PDF export when clicking the **Export PDF** button:
1. Ensure your browser's Print Dialog opens.
2. Under "More settings", **uncheck "Headers and footers"** to remove the default browser date and URL text.
3. Make sure **"Background graphics"** is checked (or leave as is, as the CSS attempts to force this) to ensure code blocks and diagrams keep their subtle background colors.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org) (App Router)
- **Styling:** [Tailwind CSS](https://tailwindcss.com)
- **Markdown Parsing:** `markdown-it`, `markdown-it-mathjax3`, `markdown-it-mermaid`
- **Package Manager:** `pnpm`
