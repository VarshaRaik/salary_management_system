import axios from "axios";

const API = axios.create({
  baseURL: "/api/v1",
  headers: { "Content-Type": "application/json" },
});

// ---- JWT Token Interceptor ----
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/";
    }
    return Promise.reject(error);
  }
);

// ---- Auth ----
export const login = (email, password) =>
  API.post("/auth/login", { email, password }).then((res) => res.data);

export const signup = (data) =>
  API.post("/auth/signup", data).then((res) => res.data);

export const getMe = () =>
  API.get("/auth/me").then((res) => res.data);

// ---- Employees CRUD ----
export const getEmployees = (params = {}) =>
  API.get("/employees", { params }).then((res) => res.data);

export const getEmployee = (id) =>
  API.get(`/employees/${id}`).then((res) => res.data);

export const createEmployee = (data) =>
  API.post("/employees", { employee: data }).then((res) => res.data);

export const updateEmployee = (id, data) =>
  API.put(`/employees/${id}`, { employee: data }).then((res) => res.data);

export const deleteEmployee = (id) =>
  API.delete(`/employees/${id}`).then((res) => res.data);

// ---- Insights ----
export const getInsightsByCountry = (params = {}) =>
  API.get("/insights/by_country", { params }).then((res) => res.data);

export const getInsightsByJobTitle = (params = {}) =>
  API.get("/insights/by_job_title", { params }).then((res) => res.data);

export const getInsightsByDepartment = (params = {}) =>
  API.get("/insights/by_department", { params }).then((res) => res.data);

export const getHeadcount = (params = {}) =>
  API.get("/insights/headcount", { params }).then((res) => res.data);

export const getSummary = () =>
  API.get("/insights/summary").then((res) => res.data);

export default API;
