import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import OgMetaGeneratorPage from "./page";

describe("OgMetaGeneratorPage", () => {
  it("renders form, preview, and generated tags", () => {
    render(<OgMetaGeneratorPage />);

    expect(
      screen.getByRole("heading", { name: "Open Graph / Meta Tag 產生器" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("標題")).toHaveValue("Convenient Scripts");
    expect(screen.getByText("分享卡片預覽")).toBeInTheDocument();
    expect(screen.getByText(/og:title/)).toBeInTheDocument();
  });
});
