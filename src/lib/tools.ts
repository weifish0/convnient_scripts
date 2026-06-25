export type ToolAccent =
  | "indigo"
  | "emerald"
  | "sky"
  | "amber"
  | "rose"
  | "violet"
  | "cyan"
  | "teal"
  | "slate";

export type ToolInfo = {
  href: string;
  title: string;
  navLabel: string;
  icon: string;
  description: string;
  actionLabel: string;
  accent: ToolAccent;
};

export const tools: ToolInfo[] = [
  {
    href: "/md2pdf",
    title: "Markdown 轉 PDF",
    navLabel: "MD to PDF",
    icon: "File",
    description:
      "上傳 .md 檔案或使用所見即所得畫布，一鍵轉換成排版乾淨、支援繁體中文的 PDF。",
    actionLabel: "開始轉換",
    accent: "indigo",
  },
  {
    href: "/qrcode",
    title: "客製化 QR Code",
    navLabel: "QR Code",
    icon: "QR",
    description:
      "建立網址、文字、Email、電話或 Wi-Fi QR Code，調整顏色、樣式與中央 Logo。",
    actionLabel: "開始製作",
    accent: "emerald",
  },
  {
    href: "/chinese-converter",
    title: "繁體簡體轉換",
    navLabel: "繁簡轉換",
    icon: "文",
    description:
      "在繁體、簡體、香港與台灣用語之間快速轉換，適合整理文章、字幕與文件內容。",
    actionLabel: "開始轉換",
    accent: "rose",
  },
  {
    href: "/text-stats",
    title: "字數 / 行數 / 閱讀時間統計",
    navLabel: "文字統計",
    icon: "Aa",
    description:
      "即時統計中文字數、英文單字、字元、行數、段落數與預估閱讀時間。",
    actionLabel: "查看統計",
    accent: "sky",
  },
  {
    href: "/image-resizer",
    title: "圖片壓縮 / 尺寸調整",
    navLabel: "圖片壓縮",
    icon: "Img",
    description:
      "上傳圖片後調整尺寸、品質與輸出格式，快速下載壓縮後的 PNG、JPEG 或 WebP。",
    actionLabel: "處理圖片",
    accent: "amber",
  },
  {
    href: "/color-converter",
    title: "色碼轉換器",
    navLabel: "色碼轉換",
    icon: "#",
    description:
      "在 HEX、RGB、HSL 之間互轉，檢查亮度、對比與常用 CSS 色彩格式。",
    actionLabel: "轉換色碼",
    accent: "violet",
  },
  {
    href: "/qr-scanner",
    title: "QR Code 掃描 / 解析",
    navLabel: "QR 掃描",
    icon: "Scan",
    description:
      "上傳或直接貼上 QR Code 圖片解析內容，支援 Windows Ctrl+V 與 macOS Cmd+V。",
    actionLabel: "解析 QR",
    accent: "cyan",
  },
  {
    href: "/mermaid-preview",
    title: "Mermaid 預覽器",
    navLabel: "Mermaid",
    icon: "M",
    description:
      "貼上 Mermaid 語法即時渲染流程圖、時序圖與架構圖，並可下載 SVG。",
    actionLabel: "預覽圖表",
    accent: "teal",
  },
  {
    href: "/og-meta-generator",
    title: "Open Graph / Meta Tag 產生器",
    navLabel: "Meta Tags",
    icon: "OG",
    description:
      "輸入標題、描述、網址與圖片，預覽社群分享卡片並產生 SEO / Open Graph 標籤。",
    actionLabel: "產生標籤",
    accent: "slate",
  },
];
