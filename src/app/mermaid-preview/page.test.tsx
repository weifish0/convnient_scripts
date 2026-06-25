import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import MermaidPreviewPage from "./page";

vi.mock("mermaid", () => ({
  default: {
    initialize: vi.fn(),
    render: vi.fn(async () => ({ svg: "<svg><text>mock</text></svg>" })),
  },
}));

describe("MermaidPreviewPage", () => {
  it("renders editor and export controls", () => {
    render(<MermaidPreviewPage />);

    expect(screen.getByRole("heading", { name: "Mermaid 預覽器" })).toBeInTheDocument();
    expect(screen.getByText("Mermaid 語法")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "下載 SVG" })).toBeDisabled();
  });
});
