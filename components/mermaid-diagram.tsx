"use client";

import { useEffect, useId, useState } from "react";

type Props = {
  chart: string;
};

export function MermaidDiagram({ chart }: Props) {
  const reactId = useId();
  const [svg, setSvg] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    async function render() {
      try {
        const { default: mermaid } = await import("mermaid");
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: media.matches ? "dark" : "neutral",
          fontFamily: "var(--font-figtree), system-ui, sans-serif",
        });

        const uniqueId = `mermaid-${reactId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
        const { svg: rendered } = await mermaid.render(uniqueId, chart);
        if (!cancelled) {
          setSvg(rendered);
          setFailed(false);
        }
      } catch {
        if (!cancelled) {
          setSvg(null);
          setFailed(true);
        }
      }
    }

    render();

    const onThemeChange = () => {
      render();
    };
    media.addEventListener("change", onThemeChange);

    return () => {
      cancelled = true;
      media.removeEventListener("change", onThemeChange);
    };
  }, [chart, reactId]);

  if (failed || !svg) {
    return (
      <pre className="mt-3 overflow-x-auto rounded-[20px] border border-outline bg-panel p-4 text-xs leading-relaxed text-ink">
        <code>{chart}</code>
      </pre>
    );
  }

  return (
    <div
      className="mt-3 overflow-x-auto rounded-[20px] border border-outline bg-panel p-4 [&_svg]:mx-auto [&_svg]:max-w-full"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
