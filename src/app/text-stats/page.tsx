"use client";

import { Clipboard, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { calculateTextStats } from "@/lib/text-stats";

const sampleText =
  "這是一段用來測試閱讀時間的文字。\nIt also includes English words.\n\n第二段會讓段落統計更清楚。";

const statLabels: { key: keyof ReturnType<typeof calculateTextStats>; label: string }[] = [
  { key: "characters", label: "總字元" },
  { key: "charactersNoSpaces", label: "不含空白" },
  { key: "chineseCharacters", label: "中文字" },
  { key: "englishWords", label: "英文單字" },
  { key: "lines", label: "總行數" },
  { key: "nonEmptyLines", label: "非空行" },
  { key: "paragraphs", label: "段落" },
  { key: "readingLabel", label: "閱讀時間" },
];

export default function TextStatsPage() {
  const [text, setText] = useState(sampleText);
  const stats = useMemo(() => calculateTextStats(text), [text]);

  const copyReport = async () => {
    const report = statLabels
      .map(({ key, label }) => `${label}: ${stats[key]}`)
      .join("\n");
    await navigator.clipboard.writeText(report);
    toast.success("已複製統計結果");
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
          字數 / 行數 / 閱讀時間統計
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
          貼上文章、筆記或文件內容，即時統計字元、中文字、英文單字、行數、段落與預估閱讀時間。
        </p>
      </header>

      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
          <Textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            className="min-h-[460px] resize-y text-base leading-7"
            placeholder="貼上要統計的文字"
          />
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => setText(sampleText)}>
              範例文字
            </Button>
            <Button variant="outline" onClick={() => setText("")}>
              <Trash2 className="size-4" />
              清空
            </Button>
            <Button onClick={copyReport} disabled={!text.trim()}>
              <Clipboard className="size-4" />
              複製統計
            </Button>
          </div>
        </div>

        <aside className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {statLabels.map(({ key, label }) => (
            <div
              key={key}
              className="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.03]"
            >
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {label}
              </p>
              <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                {stats[key]}
              </p>
            </div>
          ))}
        </aside>
      </section>
    </div>
  );
}
