import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ImageResizerPage from "./page";

describe("ImageResizerPage", () => {
  it("renders upload and output controls", () => {
    render(<ImageResizerPage />);

    expect(
      screen.getByRole("heading", { name: "圖片壓縮 / 尺寸調整" }),
    ).toBeInTheDocument();
    expect(screen.getByText("原始圖片")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "產生圖片" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "下載圖片" })).toBeDisabled();
  });
});
