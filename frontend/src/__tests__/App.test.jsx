import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "../App";

describe("App", () => {
  it("renders login page when not authenticated", () => {
    window.localStorage.clear();

    render(<App />);

    expect(screen.getByText("💰 Salary Manager")).toBeInTheDocument();
    expect(screen.getByText("HR Management Portal")).toBeInTheDocument();
  });

  it("shows login and signup tabs", () => {
    window.localStorage.clear();

    render(<App />);

    expect(screen.getByRole("tab", { name: /login/i })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /sign up/i })).toBeInTheDocument();
  });
});
