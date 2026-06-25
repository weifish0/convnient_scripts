import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import TextStatsPage from "./page";

describe("TextStatsPage", () => {
  it("renders the statistics dashboard", () => {
    render(<TextStatsPage />);

    expect(
      screen.getByRole("heading", { name: "字數 / 行數 / 閱讀時間統計" }),
    ).toBeInTheDocument();
    expect(screen.getByText("總字元")).toBeInTheDocument();
    expect(screen.getByText("閱讀時間")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "複製統計" })).toBeEnabled();
  });
});
