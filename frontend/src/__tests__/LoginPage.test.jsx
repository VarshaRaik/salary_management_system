import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import LoginPage from "../pages/LoginPage";

describe("LoginPage", () => {
  it("renders login form with email and password fields", () => {
    render(<LoginPage onLogin={() => {}} />);

    expect(screen.getByText("💰 Salary Manager")).toBeInTheDocument();
    expect(screen.getByText("HR Management Portal")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Password")).toBeInTheDocument();
  });

  it("renders login and signup tabs", () => {
    render(<LoginPage onLogin={() => {}} />);

    expect(screen.getByRole("tab", { name: /login/i })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /sign up/i })).toBeInTheDocument();
  });
});
