"use client";

/* eslint-disable @next/next/no-img-element */
import { Download, ImageIcon, Upload } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type OutputFormat = "image/jpeg" | "image/png" | "image/webp";

type ImageState = {
  name: string;
  src: string;
  width: number;
  height: number;
  size: number;
};

type ResultState = {
  url: string;
  size: number;
  width: number;
  height: number;
  extension: string;
};

const formatOptions: { value: OutputFormat; label: string; extension: string }[] = [
  { value: "image/webp", label: "WebP", extension: "webp" },
  { value: "image/jpeg", label: "JPEG", extension: "jpg" },
  { value: "image/png", label: "PNG", extension: "png" },
];

function formatBytes(bytes: number) {
  if (bytes === 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / 1024 ** index).toFixed(index === 0 ? 0 : 1)} ${units[index]}`;
}

export default function ImageResizerPage() {
  const [image, setImage] = useState<ImageState | null>(null);
  const [targetWidth, setTargetWidth] = useState(0);
  const [targetHeight, setTargetHeight] = useState(0);
  const [keepRatio, setKeepRatio] = useState(true);
  const [format, setFormat] = useState<OutputFormat>("image/webp");
  const [quality, setQuality] = useState(82);
  const [result, setResult] = useState<ResultState | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const selectedFormat = useMemo(
    () => formatOptions.find((option) => option.value === format) ?? formatOptions[0],
    [format],
  );

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("請選擇圖片檔案");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const src = String(reader.result);
      const preview = new Image();
      preview.onload = () => {
        setImage({
          name: file.name,
          src,
          width: preview.naturalWidth,
          height: preview.naturalHeight,
          size: file.size,
        });
        setTargetWidth(preview.naturalWidth);
        setTargetHeight(preview.naturalHeight);
        setResult(null);
      };
      preview.onerror = () => toast.error("圖片讀取失敗");
      preview.src = src;
    };
    reader.onerror = () => toast.error("檔案讀取失敗");
    reader.readAsDataURL(file);
  };

  const updateWidth = (nextWidth: number) => {
    if (!image) return;
    const safeWidth = Math.max(1, nextWidth);
    setTargetWidth(safeWidth);
    if (keepRatio) {
      setTargetHeight(Math.max(1, Math.round((safeWidth / image.width) * image.height)));
    }
  };

  const updateHeight = (nextHeight: number) => {
    if (!image) return;
    const safeHeight = Math.max(1, nextHeight);
    setTargetHeight(safeHeight);
    if (keepRatio) {
      setTargetWidth(Math.max(1, Math.round((safeHeight / image.height) * image.width)));
    }
  };

  const processImage = async () => {
    if (!image) return;

    const source = new Image();
    source.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      const context = canvas.getContext("2d");
      if (!context) {
        toast.error("瀏覽器不支援 Canvas");
        return;
      }
      context.imageSmoothingQuality = "high";
      context.drawImage(source, 0, 0, targetWidth, targetHeight);
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            toast.error("圖片輸出失敗");
            return;
          }
          if (result) URL.revokeObjectURL(result.url);
          setResult({
            url: URL.createObjectURL(blob),
            size: blob.size,
            width: targetWidth,
            height: targetHeight,
            extension: selectedFormat.extension,
          });
          toast.success("圖片已處理完成");
        },
        format,
        format === "image/png" ? undefined : quality / 100,
      );
    };
    source.onerror = () => toast.error("圖片處理失敗");
    source.src = image.src;
  };

  const downloadResult = () => {
    if (!result || !image) return;
    const baseName = image.name.replace(/\.[^/.]+$/, "") || "image";
    const link = document.createElement("a");
    link.href = result.url;
    link.download = `${baseName}-${result.width}x${result.height}.${result.extension}`;
    link.click();
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
          圖片壓縮 / 尺寸調整
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
          在瀏覽器內調整圖片尺寸、輸出格式與壓縮品質，不會上傳檔案到伺服器。
        </p>
      </header>

      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[360px] w-full rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 p-4 text-slate-500 transition hover:border-amber-400 hover:bg-amber-50/60 dark:border-white/10 dark:bg-slate-950/40 dark:text-slate-400 dark:hover:border-amber-400/60 dark:hover:bg-amber-400/5"
          >
            {image ? (
              <img
                src={image.src}
                alt={image.name}
                className="mx-auto max-h-[520px] max-w-full rounded-xl object-contain"
              />
            ) : (
              <span className="flex flex-col items-center justify-center gap-3">
                <ImageIcon className="size-12" />
                <span className="text-base font-medium">點擊上傳圖片</span>
                <span className="text-sm">支援 PNG、JPEG、WebP 等瀏覽器可讀格式</span>
              </span>
            )}
          </button>
          <Input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) handleFile(file);
            }}
          />
        </div>

        <aside className="space-y-4 rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              原始圖片
            </p>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
              {image
                ? `${image.width} x ${image.height} · ${formatBytes(image.size)}`
                : "尚未選擇圖片"}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="target-width">寬度</Label>
              <Input
                id="target-width"
                type="number"
                min={1}
                value={targetWidth || ""}
                disabled={!image}
                onChange={(event) => updateWidth(Number(event.target.value))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="target-height">高度</Label>
              <Input
                id="target-height"
                type="number"
                min={1}
                value={targetHeight || ""}
                disabled={!image}
                onChange={(event) => updateHeight(Number(event.target.value))}
              />
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={keepRatio}
              disabled={!image}
              onChange={(event) => setKeepRatio(event.target.checked)}
              className="size-4 rounded border-slate-300"
            />
            鎖定原始比例
          </label>

          <div className="space-y-2">
            <Label htmlFor="format">輸出格式</Label>
            <select
              id="format"
              value={format}
              onChange={(event) => setFormat(event.target.value as OutputFormat)}
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-ring focus:ring-3 focus:ring-ring/50 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200"
            >
              {formatOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <Label htmlFor="quality">品質</Label>
              <span className="text-sm text-slate-500">{quality}%</span>
            </div>
            <input
              id="quality"
              type="range"
              min={10}
              max={100}
              value={quality}
              disabled={!image || format === "image/png"}
              onChange={(event) => setQuality(Number(event.target.value))}
              className="w-full accent-amber-600 disabled:opacity-50"
            />
            <p className="text-xs text-slate-500 dark:text-slate-400">
              PNG 為無損格式，品質滑桿只套用於 JPEG 與 WebP。
            </p>
          </div>

          <Button onClick={processImage} disabled={!image} className="w-full">
            <Upload className="size-4" />
            產生圖片
          </Button>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-950/40">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              輸出結果
            </p>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
              {result
                ? `${result.width} x ${result.height} · ${formatBytes(result.size)}`
                : "尚未產生"}
            </p>
            <Button
              variant="outline"
              onClick={downloadResult}
              disabled={!result}
              className="mt-3 w-full"
            >
              <Download className="size-4" />
              下載圖片
            </Button>
          </div>
        </aside>
      </section>
    </div>
  );
}
