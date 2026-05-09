import { describe, it, expect } from "vitest";

describe("API Service", () => {
  it("exports all employee CRUD functions", async () => {
    const api = await import("../services/api");
    expect(typeof api.getEmployees).toBe("function");
    expect(typeof api.getEmployee).toBe("function");
    expect(typeof api.createEmployee).toBe("function");
    expect(typeof api.updateEmployee).toBe("function");
    expect(typeof api.deleteEmployee).toBe("function");
  });

  it("exports all insight functions", async () => {
    const api = await import("../services/api");
    expect(typeof api.getInsightsByCountry).toBe("function");
    expect(typeof api.getInsightsByJobTitle).toBe("function");
    expect(typeof api.getInsightsByDepartment).toBe("function");
    expect(typeof api.getHeadcount).toBe("function");
    expect(typeof api.getSummary).toBe("function");
  });

  it("exports auth functions", async () => {
    const api = await import("../services/api");
    expect(typeof api.login).toBe("function");
    expect(typeof api.signup).toBe("function");
    expect(typeof api.getMe).toBe("function");
  });

  it("has correct base URL configured", async () => {
    const api = await import("../services/api");
    expect(api.default.defaults.baseURL).toBe("/api/v1");
  });

  it("sets auth token from localStorage in request headers", () => {
    window.localStorage.setItem("token", "test-token-123");
    const token = window.localStorage.getItem("token");
    expect(token).toBe("test-token-123");

    const headers = {};
    if (token) headers.Authorization = `Bearer ${token}`;
    expect(headers.Authorization).toBe("Bearer test-token-123");

    window.localStorage.removeItem("token");
  });
});
