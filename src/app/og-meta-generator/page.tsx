"use client";

/* eslint-disable @next/next/no-img-element */
import { Clipboard, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { generateMetaTags, type MetaTagInput } from "@/lib/meta-tags";

const defaults: MetaTagInput = {
  title: "Convenient Scripts",
  description: "好用的各種小工具集合，快速處理文件、圖片、色碼與網頁標籤。",
  url: "https://example.com",
  image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop",
  siteName: "Convenient Scripts",
  locale: "zh_TW",
  type: "website",
  twitterCard: "summary_large_image",
};

export default function OgMetaGeneratorPage() {
  const [form, setForm] = useState<MetaTagInput>(defaults);
  const tags = useMemo(() => generateMetaTags(form), [form]);

  const update = <Key extends keyof MetaTagInput>(
    key: Key,
    value: MetaTagInput[Key],
  ) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const copyTags = async () => {
    await navigator.clipboard.writeText(tags);
    toast.success("已複製 Meta Tags");
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
          Open Graph / Meta Tag 產生器
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
          輸入頁面資訊後產生 SEO、Open Graph 與 Twitter/X 分享標籤，並即時預覽社群卡片。
        </p>
      </header>

      <section className="grid gap-6 lg:grid-cols-[420px_minmax(0,1fr)]">
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
          <div className="space-y-2">
            <Label htmlFor="meta-title">標題</Label>
            <Input
              id="meta-title"
              value={form.title}
              onChange={(event) => update("title", event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="meta-description">描述</Label>
            <Textarea
              id="meta-description"
              value={form.description}
              onChange={(event) => update("description", event.target.value)}
              className="min-h-24"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="meta-url">頁面網址</Label>
            <Input
              id="meta-url"
              value={form.url}
              onChange={(event) => update("url", event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="meta-image">圖片網址</Label>
            <Input
              id="meta-image"
              value={form.image}
              onChange={(event) => update("image", event.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="meta-site">網站名稱</Label>
              <Input
                id="meta-site"
                value={form.siteName}
                onChange={(event) => update("siteName", event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="meta-locale">語系</Label>
              <Input
                id="meta-locale"
                value={form.locale}
                onChange={(event) => update("locale", event.target.value)}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="meta-type">OG 類型</Label>
              <select
                id="meta-type"
                value={form.type}
                onChange={(event) => update("type", event.target.value)}
                className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-ring focus:ring-3 focus:ring-ring/50 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200"
              >
                <option value="website">website</option>
                <option value="article">article</option>
                <option value="profile">profile</option>
                <option value="product">product</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="twitter-card">Twitter 卡片</Label>
              <select
                id="twitter-card"
                value={form.twitterCard}
                onChange={(event) =>
                  update("twitterCard", event.target.value as MetaTagInput["twitterCard"])
                }
                className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-ring focus:ring-3 focus:ring-ring/50 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200"
              >
                <option value="summary_large_image">summary_large_image</option>
                <option value="summary">summary</option>
              </select>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => setForm(defaults)}>
              <RotateCcw className="size-4" />
              重設
            </Button>
            <Button onClick={copyTags}>
              <Clipboard className="size-4" />
              複製標籤
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
            <p className="mb-3 text-sm font-medium text-slate-500 dark:text-slate-400">
              分享卡片預覽
            </p>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-slate-950">
              {form.image ? (
                <img
                  src={form.image}
                  alt=""
                  className="aspect-[1.91/1] w-full object-cover"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <div className="aspect-[1.91/1] bg-slate-100 dark:bg-slate-900" />
              )}
              <div className="space-y-2 p-5">
                <p className="truncate text-sm uppercase tracking-wide text-slate-500">
                  {form.siteName || form.url}
                </p>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {form.title || "頁面標題"}
                </h2>
                <p className="line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {form.description || "頁面描述會顯示在這裡。"}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                產生的 HTML
              </p>
              <Button variant="outline" size="sm" onClick={copyTags}>
                <Clipboard className="size-4" />
                複製
              </Button>
            </div>
            <pre className="max-h-[420px] overflow-auto rounded-xl bg-slate-950 p-4 text-sm leading-6 text-slate-100">
              <code>{tags}</code>
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
}
