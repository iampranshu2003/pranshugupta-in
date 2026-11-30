import { Marked } from "marked";
import { codeToHtml } from "shiki";

const SHIKI_THEMES = {
  light: "github-light",
  dark: "github-dark",
} as const;

async function highlightCode(code: string, lang?: string): Promise<string> {
  const language = lang?.trim().toLowerCase() || "text";
  try {
    return await codeToHtml(code, {
      lang: language,
      themes: SHIKI_THEMES,
      defaultColor: "light",
    });
  } catch {
    return await codeToHtml(code, {
      lang: "text",
      themes: SHIKI_THEMES,
      defaultColor: "light",
    });
  }
}

// Server-side Markdown -> HTML renderer with Shiki syntax highlighting.
// Content comes only from owner-written Supabase rows (protected by RLS).
export async function renderMarkdown(markdown: string): Promise<string> {
  const codeBlocks: { placeholder: string; code: string; lang?: string }[] = [];

  const marked = new Marked({
    gfm: true,
    breaks: false,
    renderer: {
      code({ text, lang }) {
        const placeholder = `<!--SHIKI_BLOCK_${codeBlocks.length}-->`;
        codeBlocks.push({ placeholder, code: text, lang });
        return placeholder;
      },
    },
  });

  let html = await marked.parse(markdown);

  if (codeBlocks.length > 0) {
    const highlighted = await Promise.all(
      codeBlocks.map((b) => highlightCode(b.code, b.lang)),
    );
    codeBlocks.forEach((block, idx) => {
      html = html.replace(block.placeholder, highlighted[idx] ?? "");
    });
  }

  return html;
}

export function estimateReadingMinutes(markdown: string): number {
  const words = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
