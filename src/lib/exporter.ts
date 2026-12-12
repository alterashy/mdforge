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

  // ── Restore everything cleanly after the print dialog closes ────────────────
  let restored = false;
  const restore = async () => {
    if (restored) return;
    restored = true;
    window.removeEventListener("afterprint", handleAfterPrint);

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
            node.innerHTML = mermaidOriginalHtml[i];
          }
        }
      } catch {
        mermaidNodes.forEach((n, i) => { n.innerHTML = mermaidOriginalHtml[i]; });
      }
    }
  };

  const handleAfterPrint = () => {
    void restore();
  };

  window.addEventListener("afterprint", handleAfterPrint, { once: true });
  window.print();
  // Fallback for browsers that do not fire `afterprint` reliably
  setTimeout(() => {
    void restore();
  }, 60000);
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
  <!-- Highlight.js Light Editorial Theme -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.11.1/styles/github.min.css">
  <!-- Editorial Print Foundry Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&display=swap" rel="stylesheet">
  <style>
    :root {
      --paper: #f6f3ec;
      --sheet: #fcfbf8;
      --surface: #efeae0;
      --ink: #161513;
      --ink-muted: #57534c;
      --ink-subtle: #857f75;
      --rule: #ddd6c9;
      --accent: #c44328;
    }
    * {
      box-sizing: border-box;
    }
    body {
      margin: 0;
      padding: 40px 20px 64px;
      font-family: 'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      background-color: var(--paper);
      color: var(--ink);
      line-height: 1.72;
      font-size: 15px;
      -webkit-font-smoothing: antialiased;
    }
    .document-container {
      max-width: 820px;
      margin: 0 auto;
      background-color: var(--sheet);
      border: 1px solid var(--rule);
      padding: 48px 56px;
      box-shadow: 0 24px 60px -24px rgba(22, 21, 19, 0.18), 0 4px 14px -4px rgba(22, 21, 19, 0.06);
    }
    h1, h2, h3, h4, h5, h6 {
      color: var(--ink);
      font-weight: 500;
      margin-top: 1.7em;
      margin-bottom: 0.6em;
    }
    h1, h2, h3, h4 {
      font-family: 'Newsreader', Georgia, 'Times New Roman', serif;
      letter-spacing: -0.02em;
    }
    h1 { font-size: 2.15em; line-height: 1.12; border-bottom: 1px solid var(--rule); padding-bottom: 0.25em; margin-top: 0; }
    h2 { font-size: 1.55em; line-height: 1.2; border-bottom: 1px solid var(--rule); padding-bottom: 0.22em; }
    h3 { font-size: 1.25em; line-height: 1.28; }
    p, ul, ol, blockquote, table, pre {
      margin-top: 0;
      margin-bottom: 1.15em;
    }
    a { color: var(--accent); text-decoration: underline; text-underline-offset: 3px; }
    code {
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 0.86em;
      background: var(--surface);
      padding: 0.15em 0.4em;
      border-radius: 2px;
      color: var(--ink);
    }
    pre {
      background: var(--paper);
      border: 1px solid var(--rule);
      border-radius: 2px;
      padding: 16px;
      overflow-x: auto;
    }
    pre code {
      background: transparent;
      border: none;
      padding: 0;
      font-size: 0.88em;
      color: var(--ink);
    }
    blockquote {
      border-left: 2px solid var(--accent);
      padding: 2px 16px;
      margin-left: 0;
      color: var(--ink-muted);
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 1.5em;
    }
    th, td {
      border: 1px solid var(--rule);
      padding: 8px 12px;
      text-align: left;
    }
    th {
      background-color: var(--paper);
      color: var(--ink);
      font-weight: 600;
    }
    tr:nth-child(2n) {
      background-color: #faf8f4;
    }
    hr {
      border: none;
      height: 1px;
      background: var(--rule);
      margin: 2em 0;
    }
    .footer {
      margin-top: 44px;
      padding-top: 16px;
      border-top: 1px solid var(--rule);
      font-size: 11px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--ink-subtle);
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-family: 'JetBrains Mono', monospace;
    }
    @media (max-width: 640px) {
      body { padding: 16px 12px 40px; }
      .document-container { padding: 28px 22px; }
    }
    @media print {
      @page { size: A4 portrait; margin: 15mm 12mm; }
      body { background: #ffffff; color: #24221f; padding: 0; font-size: 10.5pt; line-height: 1.65; }
      .document-container { border: none; box-shadow: none; padding: 0; max-width: 100%; background: #ffffff; }
      h1, h2, h3, h4, h5, h6 { color: #161513; break-after: avoid-page; }
      pre, pre code { white-space: pre-wrap; word-break: break-word; overflow: visible; }
      thead { display: table-header-group; }
      tr, blockquote, .katex-display, img { break-inside: avoid; }
      .footer { display: none; }
    }
  </style>
</head>
<body>
  <div class="document-container">
    ${renderedHtml}
    <div class="footer">
      <span>Exported with MDForge</span>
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
