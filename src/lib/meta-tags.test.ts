import { describe, expect, it } from "vitest";
import { generateMetaTags } from "./meta-tags";

describe("generateMetaTags", () => {
  it("generates escaped Open Graph and Twitter tags", () => {
    const tags = generateMetaTags({
      title: "A&B 工具",
      description: "快速 <方便>",
      url: "https://example.com",
      image: "https://example.com/og.png",
      siteName: "Convenient Scripts",
      locale: "zh_TW",
      type: "website",
      twitterCard: "summary_large_image",
    });

    expect(tags).toContain("<title>A&amp;B 工具</title>");
    expect(tags).toContain('property="og:title" content="A&amp;B 工具"');
    expect(tags).toContain('name="twitter:card" content="summary_large_image"');
    expect(tags).toContain("快速 &lt;方便&gt;");
  });
});
