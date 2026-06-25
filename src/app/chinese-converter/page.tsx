"use client";

import OpenCC from "opencc-js";
import { ArrowLeftRight, Clipboard, RotateCcw, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Locale = "tw" | "hk" | "cn" | "t";

const localeOptions: { value: Locale; label: string }[] = [
  { value: "tw", label: "繁體中文（台灣）" },
  { value: "hk", label: "繁體中文（香港）" },
  { value: "cn", label: "簡體中文（中國大陸）" },
  { value: "t", label: "OpenCC 標準繁體" },
];

const sampleText = "这里可以快速转换繁体、简体与地区用语。";

export default function ChineseConverterPage() {
  const [sourceLocale, setSourceLocale] = useState<Locale>("cn");
  const [targetLocale, setTargetLocale] = useState<Locale>("tw");
  const [sourceText, setSourceText] = useState(sampleText);

  const converter = useMemo(
    () => OpenCC.Converter({ from: sourceLocale, to: targetLocale }),
    [sourceLocale, targetLocale],
  );
  const convertedText = useMemo(
    () => converter(sourceText),
    [converter, sourceText],
  );

  const copyResult = async () => {
    await navigator.clipboard.writeText(convertedText);
    toast.success("已複製轉換結果");
  };

  const swapLocales = () => {
    setSourceLocale(targetLocale);
    setTargetLocale(sourceLocale);
    setSourceText(convertedText);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
          繁體簡體轉換
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
          使用 OpenCC 字典在台灣繁體、香港繁體、簡體中文與標準繁體之間轉換。
        </p>
      </header>

      <section className="grid gap-4 lg:grid-cols-[1fr_auto_1fr] lg:items-start">
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
          <div className="flex items-center justify-between gap-3">
            <Label htmlFor="source-locale">來源語系</Label>
            <select
              id="source-locale"
              value={sourceLocale}
              onChange={(event) => setSourceLocale(event.target.value as Locale)}
              className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-ring focus:ring-3 focus:ring-ring/50 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200"
            >
              {localeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <Textarea
            value={sourceText}
            onChange={(event) => setSourceText(event.target.value)}
            className="min-h-[360px] resize-y text-base leading-7"
            placeholder="貼上要轉換的文字"
          />
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => setSourceText(sampleText)}>
              <RotateCcw className="size-4" />
              範例文字
            </Button>
            <Button variant="outline" onClick={() => setSourceText("")}>
              <Trash2 className="size-4" />
              清空
            </Button>
          </div>
        </div>

        <div className="flex justify-center lg:pt-20">
          <Button
            type="button"
            variant="outline"
            size="icon-lg"
            onClick={swapLocales}
            title="交換來源與目標"
            aria-label="交換來源與目標"
          >
            <ArrowLeftRight className="size-5" />
          </Button>
        </div>

        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
          <div className="flex items-center justify-between gap-3">
            <Label htmlFor="target-locale">目標語系</Label>
            <select
              id="target-locale"
              value={targetLocale}
              onChange={(event) => setTargetLocale(event.target.value as Locale)}
              className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-ring focus:ring-3 focus:ring-ring/50 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200"
            >
              {localeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <Textarea
            value={convertedText}
            readOnly
            className="min-h-[360px] resize-y bg-slate-50 text-base leading-7 dark:bg-slate-950/40"
            aria-label="轉換結果"
          />
          <Button onClick={copyResult} disabled={!convertedText}>
            <Clipboard className="size-4" />
            複製結果
          </Button>
        </div>
      </section>
    </div>
  );
}
