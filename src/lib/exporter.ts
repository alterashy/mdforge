/**
 * MDForge Multi-Format Exporter
 * Handles exporting documents to various formats (PDF, HTML, Markdown, and future targets).
 */

export interface ExportOptions {
  title: string;
  pageSize?: "A4" | "Letter" | "Legal";
  margins?: "normal" | "compact" | "wide";
  theme?: "light" | "dark";
}

/** Maps margin preset names to CSS @page margin values. */
const MARGIN_MAP: Record<NonNullable<ExportOptions["margins"]>, string> = {
  compact: "10mm 8mm",
  normal:  "15mm 12mm",
  wide:    "25mm 20mm",
};

/**
 * Trigger native browser print dialog configured for high-quality PDF export.
 * Paper size and margins are injected as a temporary @page rule so the browser
 * honours them before the print dialog opens.
 */
export async function exportPDF(options?: Partial<ExportOptions>): Promise<void> {
  const html = document.documentElement;
  const originalTitle = document.title;

  if (options?.title) {
    document.title = options.title.trim();
  }

  // Inject @page rule for chosen paper size + margins
  const size        = options?.pageSize ?? "A4";
  const margins     = options?.margins  ?? "normal";
  const marginValue = MARGIN_MAP[margins];

  const styleId = "__mdforge_print_override__";
  let styleEl = document.getElementById(styleId) as HTMLStyleElement | null;
  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = styleId;
    document.head.appendChild(styleEl);
  }
  styleEl.textContent = `@media print { @page { size: ${size} portrait; margin: ${marginValue}; } }`;

  // ── Force light mode during print ──────────────────────────────────────────
  // Strip `.dark` + data-theme from <html> AND every nested element that carries
  // data-theme="dark" (e.g. the preview-pane div) so no dark CSS selector fires.
  const wasDark   = html.classList.contains("dark");
  const prevTheme = html.getAttribute("data-theme");

  // Collect all nested dark-themed elements before we mutate them
  const nestedDark = wasDark
    ? Array.from(document.querySelectorAll<Element>('[data-theme="dark"]'))
    : [];

  if (wasDark) {
    html.classList.remove("dark");
    html.setAttribute("data-theme", "light");
    nestedDark.forEach(el => el.setAttribute("data-theme", "light"));
  }
  // ───────────────────────────────────────────────────────────────────────────

  // ── Re-render Mermaid diagrams in light theme ───────────────────────────────
  // The SVG is pre-rendered with dark fills baked in — stripping classes alone
  // does not fix it. We must re-render with theme "default" before printing.
  const mermaidNodes = Array.from(
    document.querySelectorAll<HTMLElement>(".mermaid[data-mermaid-source]")
  );
  const mermaidOriginalHtml: string[] = mermaidNodes.map(n => n.innerHTML);

  if (mermaidNodes.length > 0) {
    try {
      const mermaidModule = await import("mermaid");
      const mermaid = mermaidModule.default;
      mermaid.initialize({ startOnLoad: false, securityLevel: "loose", theme: "default" });

      for (let i = 0; i < mermaidNodes.length; i++) {
        const node = mermaidNodes[i];
        const source = decodeURIComponent(node.getAttribute("data-mermaid-source") ?? "");
        if (!source.trim()) continue;
        try {
          const { svg } = await mermaid.render(`mermaid-print-${Date.now()}-${i}`, source);
          node.innerHTML = svg;
        } catch {
          // leave original on error
        }
      }
    } catch {
      // mermaid not available
    }
  }
  // ───────────────────────────────────────────────────────────────────────────

  window.print();

  // ── Restore everything after the dialog closes ──────────────────────────────
  setTimeout(async () => {
    document.title = originalTitle;
    styleEl?.parentNode?.removeChild(styleEl);

    if (wasDark) {
      html.classList.add("dark");
      if (prevTheme) html.setAttribute("data-theme", prevTheme);
      else html.removeAttribute("data-theme");
      nestedDark.forEach(el => el.setAttribute("data-theme", "dark"));
    }

    // Re-render Mermaid back in dark theme
    if (mermaidNodes.length > 0 && wasDark) {
      try {
        const mermaidModule = await import("mermaid");
        const mermaid = mermaidModule.default;
        mermaid.initialize({ startOnLoad: false, securityLevel: "loose", theme: "dark" });

        for (let i = 0; i < mermaidNodes.length; i++) {
          const node = mermaidNodes[i];
          const source = decodeURIComponent(node.getAttribute("data-mermaid-source") ?? "");
          if (!source.trim()) continue;
          try {
            const { svg } = await mermaid.render(`mermaid-restore-${Date.now()}-${i}`, source);
            node.innerHTML = svg;
          } catch {
            node.innerHTML = mermaidOriginalHtml[i]; // fallback
          }
        }
      } catch {
        // restore original HTML as fallback
        mermaidNodes.forEach((n, i) => { n.innerHTML = mermaidOriginalHtml[i]; });
      }
    }
  }, 1500);
}



/**
 * Export a self-contained, beautifully-styled HTML document with KaTeX and Markdown styles baked in.
 */
export function exportHTML(
  renderedHtml: string,
  options: ExportOptions = { title: "MDForge-Document" }
): void {
  const title = options.title || "MDForge Document";
  const filename = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.html`;

  const standaloneHTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <!-- KaTeX Math Stylesheet -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.18.1/dist/katex.min.css">
  <!-- Highlight.js VSCode Dark Theme -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.11.1/styles/vs2015.min.css">
  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg: #0f172a;
      --card-bg: #1e293b;
      --text: #cbd5e1;
      --text-heading: #f8fafc;
      --border: #334155;
      --accent: #10b981;
    }
    * {
      box-sizing: border-box;
    }
    body {
      margin: 0;
      padding: 40px 20px;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background-color: var(--bg);
      color: var(--text);
      line-height: 1.7;
      font-size: 15px;
    }
    .document-container {
      max-width: 860px;
      margin: 0 auto;
      background-color: #020617;
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 48px;
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);
    }
    h1, h2, h3, h4, h5, h6 {
      color: var(--text-heading);
      font-weight: 600;
      line-height: 1.3;
      margin-top: 1.8em;
      margin-bottom: 0.6em;
    }
    h1 { font-size: 2em; border-bottom: 1px solid var(--border); padding-bottom: 0.3em; }
    h2 { font-size: 1.5em; border-bottom: 1px solid var(--border); padding-bottom: 0.2em; }
    h3 { font-size: 1.25em; }
    p, ul, ol, blockquote, table, pre {
      margin-top: 0;
      margin-bottom: 1.2em;
    }
    a { color: var(--accent); text-decoration: none; }
    a:hover { text-decoration: underline; }
    code {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.88em;
      background: #0f172a;
      border: 1px solid var(--border);
      padding: 0.2em 0.4em;
      border-radius: 4px;
      color: #94a3b8;
    }
    pre {
      background: #0f172a;
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 16px;
      overflow-x: auto;
    }
    pre code {
      background: transparent;
      border: none;
      padding: 0;
      font-size: 0.9em;
      color: inherit;
    }
    blockquote {
      border-left: 3px solid var(--accent);
      padding-left: 16px;
      margin-left: 0;
      color: #94a3b8;
      font-style: italic;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 1.5em;
    }
    th, td {
      border: 1px solid var(--border);
      padding: 10px 14px;
      text-align: left;
    }
    th {
      background-color: var(--card-bg);
      color: var(--text-heading);
      font-weight: 600;
    }
    hr {
      border: none;
      height: 1px;
      background: var(--border);
      margin: 2.5em 0;
    }
    .footer {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 1px solid var(--border);
      font-size: 0.8em;
      color: #64748b;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-family: 'JetBrains Mono', monospace;
    }
    @media print {
      body { background: #fff; color: #000; padding: 0; }
      .document-container { border: none; box-shadow: none; padding: 0; max-width: 100%; background: #fff; }
      h1, h2, h3, h4, h5, h6 { color: #000; }
      p, li, td { color: #333; }
      code, pre { background: #f8fafc; color: #1e293b; border-color: #cbd5e1; }
      .footer { display: none; }
    }
  </style>
</head>
<body>
  <div class="document-container">
    ${renderedHtml}
    <div class="footer">
      <span>Forged with MDForge</span>
      <span>${new Date().toLocaleDateString()}</span>
    </div>
  </div>
</body>
</html>`;

  downloadFile(filename, standaloneHTML, "text/html;charset=utf-8");
}

/**
 * Export raw Markdown text as a .md file.
 */
export function exportMarkdown(
  markdownContent: string,
  options: ExportOptions = { title: "MDForge-Document" }
): void {
  const title = options.title || "MDForge-Document";
  const filename = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.md`;
  downloadFile(filename, markdownContent, "text/markdown;charset=utf-8");
}

/**
 * Utility helper to download text as a file.
 */
function downloadFile(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
