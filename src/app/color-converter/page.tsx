"use client";

import { Clipboard, Pipette, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { contrastRatio, parseColor } from "@/lib/color";

const sampleColors = ["#0EA5E9", "#F43F5E", "#10B981", "#111827"];

export default function ColorConverterPage() {
  const [colorInput, setColorInput] = useState("#0EA5E9");
  const parsed = useMemo(() => parseColor(colorInput), [colorInput]);
  const rgbText = parsed
    ? `rgb(${parsed.rgb.r}, ${parsed.rgb.g}, ${parsed.rgb.b})`
    : "";
  const hslText = parsed
    ? `hsl(${parsed.hsl.h}, ${parsed.hsl.s}%, ${parsed.hsl.l}%)`
    : "";
  const contrastWithWhite = parsed
    ? contrastRatio(parsed.rgb, { r: 255, g: 255, b: 255 })
    : 0;
  const contrastWithBlack = parsed
    ? contrastRatio(parsed.rgb, { r: 0, g: 0, b: 0 })
    : 0;

  const copy = async (value: string) => {
    await navigator.clipboard.writeText(value);
    toast.success("已複製色碼");
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
          色碼轉換器
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
          輸入 HEX、RGB 或 HSL 色碼，快速轉換格式、查看色票與黑白文字對比。
        </p>
      </header>

      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
          <div className="space-y-2">
            <label
              htmlFor="color-input"
              className="text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              色碼
            </label>
            <div className="flex gap-2">
              <Input
                id="color-input"
                value={colorInput}
                onChange={(event) => setColorInput(event.target.value)}
                placeholder="#0EA5E9 或 rgb(14, 165, 233)"
                className="h-11 text-base"
              />
              <Input
                type="color"
                aria-label="使用色彩選擇器"
                value={parsed?.hex ?? "#0EA5E9"}
                onChange={(event) => setColorInput(event.target.value)}
                className="h-11 w-14 shrink-0 p-1"
              />
            </div>
            {!parsed && (
              <p className="text-sm text-rose-600 dark:text-rose-300">
                無法解析這個色碼，請輸入 HEX、RGB 或 HSL。
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {sampleColors.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => setColorInput(sample)}
                className="h-10 rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-700 transition hover:-translate-y-0.5 dark:border-white/10 dark:text-slate-200"
              >
                <span
                  className="mr-2 inline-block size-4 rounded align-[-3px]"
                  style={{ backgroundColor: sample }}
                />
                {sample}
              </button>
            ))}
            <Button variant="outline" onClick={() => setColorInput("#0EA5E9")}>
              <RotateCcw className="size-4" />
              重設
            </Button>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {[
              { label: "HEX", value: parsed?.hex ?? "" },
              { label: "RGB", value: rgbText },
              { label: "HSL", value: hslText },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-950/40"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {item.label}
                </p>
                <p className="mt-2 break-all font-mono text-sm text-slate-900 dark:text-white">
                  {item.value || "-"}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-3"
                  disabled={!item.value}
                  onClick={() => copy(item.value)}
                >
                  <Clipboard className="size-4" />
                  複製
                </Button>
              </div>
            ))}
          </div>
        </div>

        <aside className="space-y-4 rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
          <div
            className="flex aspect-square items-center justify-center rounded-2xl border border-slate-200 text-center shadow-inner dark:border-white/10"
            style={{ backgroundColor: parsed?.hex ?? "#E2E8F0" }}
          >
            <Pipette
              className="size-12"
              style={{ color: contrastWithWhite >= contrastWithBlack ? "#FFFFFF" : "#000000" }}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-950/40">
              <p className="text-xs text-slate-500">白字對比</p>
              <p className="mt-1 text-2xl font-bold">{contrastWithWhite}:1</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-950/40">
              <p className="text-xs text-slate-500">黑字對比</p>
              <p className="mt-1 text-2xl font-bold">{contrastWithBlack}:1</p>
            </div>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            WCAG AA 一般文字建議至少 4.5:1，大字至少 3:1。
          </p>
        </aside>
      </section>
    </div>
  );
}
