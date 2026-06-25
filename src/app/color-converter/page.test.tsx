import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ColorConverterPage from "./page";

describe("ColorConverterPage", () => {
  it("renders converted color values", () => {
    render(<ColorConverterPage />);

    expect(screen.getByRole("heading", { name: "色碼轉換器" })).toBeInTheDocument();
    expect(screen.getAllByText("#0EA5E9").length).toBeGreaterThan(0);
    expect(screen.getByText("rgb(14, 165, 233)")).toBeInTheDocument();
    expect(screen.getByText("hsl(199, 89%, 48%)")).toBeInTheDocument();
  });
});
