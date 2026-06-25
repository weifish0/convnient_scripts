"use client";

import { Clipboard, Download, RotateCcw } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

type MermaidTheme = "default" | "neutral" | "dark" | "forest";

const sampleDiagram = `flowchart TD
  A[開始] --> B{需要哪種工具?}
  B -->|文件| C[Markdown 轉 PDF]
  B -->|圖片| D[圖片壓縮]
  B -->|分享| E[Open Graph 標籤]
  C --> F[完成]
  D --> F
  E --> F`;

const themes: { value: MermaidTheme; label: string }[] = [
  { value: "default", label: "Default" },
  { value: "neutral", label: "Neutral" },
  { value: "dark", label: "Dark" },
  { value: "forest", label: "Forest" },
];

export default function MermaidPreviewPage() {
  const [code, setCode] = useState(sampleDiagram);
  const [theme, setTheme] = useState<MermaidTheme>("default");
  const [svg, setSvg] = useState("");
  const [error, setError] = useState("");
  const renderId = useRef(`mermaid-${Math.random().toString(36).slice(2)}`);

  const canRender = useMemo(() => code.trim().length > 0, [code]);

  useEffect(() => {
    if (!canRender) {
      setSvg("");
      setError("");
      return;
    }

    let cancelled = false;
    const timeout = window.setTimeout(async () => {
      try {
        const mermaidModule = await import("mermaid");
        const mermaid = mermaidModule.default;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme,
        });
        const result = await mermaid.render(
          `${renderId.current}-${Date.now()}`,
          code,
        );
        if (!cancelled) {
          setSvg(result.svg);
          setError("");
        }
      } catch (renderError) {
        if (!cancelled) {
          setSvg("");
          setError(
            renderError instanceof Error
              ? renderError.message
              : "Mermaid 語法解析失敗",
          );
        }
      }
    }, 250);

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
    };
  }, [canRender, code, theme]);

  const copyCode = async () => {
    await navigator.clipboard.writeText(code);
    toast.success("已複製 Mermaid 語法");
  };

  const downloadSvg = () => {
    if (!svg) return;
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "mermaid-diagram.svg";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
          Mermaid 預覽器
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
          貼上 Mermaid 語法即時渲染流程圖、時序圖、狀態圖與架構圖，並可下載 SVG。
        </p>
      </header>

      <section className="grid gap-6 lg:grid-cols-[420px_minmax(0,1fr)]">
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
          <div className="flex items-center justify-between gap-3">
            <label
              htmlFor="mermaid-theme"
              className="text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Mermaid 語法
            </label>
            <select
              id="mermaid-theme"
              value={theme}
              onChange={(event) => setTheme(event.target.value as MermaidTheme)}
              className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-ring focus:ring-3 focus:ring-ring/50 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200"
            >
              {themes.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <Textarea
            value={code}
            onChange={(event) => setCode(event.target.value)}
            className="min-h-[520px] resize-y font-mono text-sm leading-6"
            spellCheck={false}
          />
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => setCode(sampleDiagram)}>
              <RotateCcw className="size-4" />
              範例
            </Button>
            <Button variant="outline" onClick={copyCode} disabled={!code.trim()}>
              <Clipboard className="size-4" />
              複製語法
            </Button>
            <Button onClick={downloadSvg} disabled={!svg}>
              <Download className="size-4" />
              下載 SVG
            </Button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
          <div className="flex min-h-[620px] items-center justify-center overflow-auto rounded-xl bg-slate-50 p-6 dark:bg-slate-950/40">
            {error ? (
              <pre className="w-full whitespace-pre-wrap rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200">
                {error}
              </pre>
            ) : svg ? (
              <div
                className="mermaid-preview max-w-full"
                dangerouslySetInnerHTML={{ __html: svg }}
              />
            ) : (
              <p className="text-sm text-slate-500">輸入 Mermaid 語法後會顯示預覽</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
