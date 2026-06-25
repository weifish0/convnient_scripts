"use client";

/* eslint-disable @next/next/no-img-element */
import jsQR from "jsqr";
import { Clipboard, Copy, FileImage, ScanLine, Trash2, Upload } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type ScanState = {
  imageUrl: string;
  fileName: string;
  result: string;
};

async function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("檔案讀取失敗"));
    reader.readAsDataURL(file);
  });
}

function decodeQrFromDataUrl(dataUrl: string) {
  return new Promise<string | null>((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) {
        reject(new Error("瀏覽器不支援 Canvas"));
        return;
      }
      context.drawImage(image, 0, 0);
      const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
      const decoded = jsQR(imageData.data, imageData.width, imageData.height);
      resolve(decoded?.data ?? null);
    };
    image.onerror = () => reject(new Error("圖片讀取失敗"));
    image.src = dataUrl;
  });
}

export default function QrScannerPage() {
  const [scan, setScan] = useState<ScanState | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scanFile = useCallback(async (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("請貼上或上傳圖片檔案");
      return;
    }

    setIsScanning(true);
    try {
      const imageUrl = await readFileAsDataUrl(file);
      const result = await decodeQrFromDataUrl(imageUrl);
      setScan({
        imageUrl,
        fileName: file.name || "pasted-image",
        result: result ?? "",
      });
      if (result) {
        toast.success("QR Code 解析完成");
      } else {
        toast.error("沒有在圖片中找到 QR Code");
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "解析失敗");
    } finally {
      setIsScanning(false);
    }
  }, []);

  useEffect(() => {
    const handlePaste = (event: ClipboardEvent) => {
      const file = Array.from(event.clipboardData?.files ?? []).find((item) =>
        item.type.startsWith("image/"),
      );
      if (file) {
        event.preventDefault();
        void scanFile(file);
      }
    };

    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste);
  }, [scanFile]);

  const copyResult = async () => {
    if (!scan?.result) return;
    await navigator.clipboard.writeText(scan.result);
    toast.success("已複製解析結果");
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
          QR Code 掃描 / 解析
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
          上傳 QR Code 圖片，或在這個頁面直接使用 Ctrl+V / Cmd+V 貼上截圖解析內容。
        </p>
      </header>

      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px]">
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[420px] w-full rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 p-4 text-slate-500 transition hover:border-cyan-400 hover:bg-cyan-50/60 dark:border-white/10 dark:bg-slate-950/40 dark:text-slate-400 dark:hover:border-cyan-400/60 dark:hover:bg-cyan-400/5"
          >
            {scan?.imageUrl ? (
              <img
                src={scan.imageUrl}
                alt={scan.fileName}
                className="mx-auto max-h-[560px] max-w-full rounded-xl object-contain"
              />
            ) : (
              <span className="flex flex-col items-center justify-center gap-4">
                <ScanLine className="size-14" />
                <span className="text-base font-medium">上傳或直接貼上 QR Code 圖片</span>
                <span className="inline-flex items-center gap-2 text-sm">
                  <Clipboard className="size-4" />
                  Ctrl+V / Cmd+V 都支援
                </span>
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
              if (file) void scanFile(file);
            }}
          />
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
              <Upload className="size-4" />
              選擇圖片
            </Button>
            <Button variant="outline" onClick={() => setScan(null)} disabled={!scan}>
              <Trash2 className="size-4" />
              清空
            </Button>
          </div>
        </div>

        <aside className="space-y-4 rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-200">
              <FileImage className="size-5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-slate-900 dark:text-white">
                {scan?.fileName ?? "尚未選擇圖片"}
              </p>
              <p className="text-xs text-slate-500">
                {isScanning ? "解析中..." : "可上傳圖片或直接貼上剪貼簿圖片"}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
              解析結果
            </label>
            <Textarea
              value={scan?.result ?? ""}
              readOnly
              className="min-h-[260px] resize-y bg-slate-50 font-mono text-sm dark:bg-slate-950/40"
              placeholder="解析出的文字、網址或 Wi-Fi 設定會顯示在這裡"
            />
          </div>

          <Button onClick={copyResult} disabled={!scan?.result} className="w-full">
            <Copy className="size-4" />
            複製結果
          </Button>
        </aside>
      </section>
    </div>
  );
}
