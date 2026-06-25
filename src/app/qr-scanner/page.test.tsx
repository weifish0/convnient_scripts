import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import QrScannerPage from "./page";

describe("QrScannerPage", () => {
  it("renders paste and upload affordances", () => {
    render(<QrScannerPage />);

    expect(
      screen.getByRole("heading", { name: "QR Code 掃描 / 解析" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Ctrl+V / Cmd+V 都支援")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "選擇圖片" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "複製結果" })).toBeDisabled();
  });
});
