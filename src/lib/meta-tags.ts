export type MetaTagInput = {
  title: string;
  description: string;
  url: string;
  image: string;
  siteName: string;
  locale: string;
  type: string;
  twitterCard: "summary" | "summary_large_image";
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

export function generateMetaTags(input: MetaTagInput) {
  const tags = [
    ["title", input.title],
    ["meta", { name: "description", content: input.description }],
    ["meta", { property: "og:title", content: input.title }],
    ["meta", { property: "og:description", content: input.description }],
    ["meta", { property: "og:type", content: input.type }],
    ["meta", { property: "og:url", content: input.url }],
    ["meta", { property: "og:image", content: input.image }],
    ["meta", { property: "og:site_name", content: input.siteName }],
    ["meta", { property: "og:locale", content: input.locale }],
    ["meta", { name: "twitter:card", content: input.twitterCard }],
    ["meta", { name: "twitter:title", content: input.title }],
    ["meta", { name: "twitter:description", content: input.description }],
    ["meta", { name: "twitter:image", content: input.image }],
  ] as const;

  return tags
    .map((tag) => {
      if (tag[0] === "title") return `<title>${escapeHtml(tag[1])}</title>`;
      const attributes = Object.entries(tag[1])
        .filter(([, value]) => value.trim().length > 0)
        .map(([key, value]) => `${key}="${escapeHtml(value)}"`)
        .join(" ");
      return attributes ? `<meta ${attributes} />` : "";
    })
    .filter(Boolean)
    .join("\n");
}
