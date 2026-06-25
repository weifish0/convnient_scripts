import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ChineseConverterPage from "./page";

describe("ChineseConverterPage", () => {
  it("renders converter controls", () => {
    render(<ChineseConverterPage />);

    expect(
      screen.getByRole("heading", { name: "繁體簡體轉換" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("來源語系")).toBeInTheDocument();
    expect(screen.getByLabelText("目標語系")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "複製結果" })).toBeEnabled();
  });
});
