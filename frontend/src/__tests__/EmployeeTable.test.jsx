import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import EmployeeTable from "../components/EmployeeTable";

const mockEmployees = [
	{
		id: 1,
		full_name: "Rahul Sharma",
		email: "rahul@example.com",
		job_title: "Software Engineer",
		department: "Engineering",
		country: "India",
		salary: 1200000,
		hire_date: "2022-01-15",
	},
];

const mockMeta = {
	current_page: 1,
	total_pages: 1,
	total_count: 1,
	per_page: 25,
};

const defaultProps = {
	employees: mockEmployees,
	meta: mockMeta,
	loading: false,
	onPageChange: vi.fn(),
	onSearch: vi.fn(),
	onFilter: vi.fn(),
	onEdit: vi.fn(),
	onDelete: vi.fn(),
	onAdd: vi.fn(),
};

describe("EmployeeTable", () => {
	it("renders Add Employee button", () => {
		render(<EmployeeTable {...defaultProps} />);
		expect(screen.getByText("Add Employee")).toBeInTheDocument();
	});

	it("renders search input", () => {
		render(<EmployeeTable {...defaultProps} />);
		expect(
			screen.getByPlaceholderText("Search name, email, job title...")
		).toBeInTheDocument();
	});

	it("renders employee data in table", () => {
		render(<EmployeeTable {...defaultProps} />);
		expect(screen.getByText("Rahul Sharma")).toBeInTheDocument();
	});

	it("renders country and department filter placeholders", () => {
		render(<EmployeeTable {...defaultProps} />);
		expect(screen.getByText("Filter by Country")).toBeInTheDocument();
		expect(screen.getByText("Filter by Department")).toBeInTheDocument();
	});
});
