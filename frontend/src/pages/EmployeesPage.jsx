import { useState, useEffect, useCallback } from "react";
import { Typography } from "antd";
import EmployeeTable from "../components/EmployeeTable";
import EmployeeForm from "../components/EmployeeForm";
import { getEmployees, createEmployee, updateEmployee, deleteEmployee } from "../services/api";

const { Title } = Typography;

export default function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [meta, setMeta] = useState({});
  const [loading, setLoading] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [params, setParams] = useState({ page: 1, per_page: 25 });

  const loadEmployees = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getEmployees(params);
      setEmployees(data.employees);
      setMeta(data.meta);
    } catch (err) {
      console.error("Failed to load employees", err);
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => {
    loadEmployees();
  }, [loadEmployees]);

  const handlePageChange = (page, perPage, sort, direction) => {
    setParams((prev) => ({ ...prev, page, per_page: perPage, sort, direction }));
  };

  const handleSearch = (search) => {
    setParams((prev) => ({ ...prev, search, page: 1 }));
  };

  const handleFilter = (filters) => {
    setParams((prev) => ({ ...prev, ...filters, page: 1 }));
  };

  const handleSave = async (values, id) => {
    if (id) {
      await updateEmployee(id, values);
    } else {
      await createEmployee(values);
    }
    setFormOpen(false);
    setEditingEmployee(null);
    loadEmployees();
  };

  const handleEdit = (employee) => {
    setEditingEmployee(employee);
    setFormOpen(true);
  };

  const handleDelete = async (id) => {
    await deleteEmployee(id);
    loadEmployees();
  };

  const handleAdd = () => {
    setEditingEmployee(null);
    setFormOpen(true);
  };

  return (
    <div>
      <Title level={3}>👥 Employee Management</Title>
      <EmployeeTable
        employees={employees}
        meta={meta}
        loading={loading}
        onPageChange={handlePageChange}
        onSearch={handleSearch}
        onFilter={handleFilter}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onAdd={handleAdd}
      />
      <EmployeeForm
        open={formOpen}
        employee={editingEmployee}
        onSave={handleSave}
        onCancel={() => { setFormOpen(false); setEditingEmployee(null); }}
      />
    </div>
  );
}
