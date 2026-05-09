import { useState } from "react";
import { Table, Input, Select, Button, Space, Popconfirm, message, Tag } from "antd";
import { EditOutlined, DeleteOutlined, PlusOutlined, SearchOutlined } from "@ant-design/icons";

const { Search } = Input;

const COUNTRIES = ["India", "USA", "UK", "Germany", "Japan", "Canada", "Australia", "France", "Brazil", "Singapore"];
const DEPARTMENTS = ["Engineering", "Product", "Design", "Marketing", "Sales", "HR", "Finance", "Operations", "Legal", "Support"];

export default function EmployeeTable({ employees, meta, loading, onPageChange, onSearch, onFilter, onEdit, onDelete, onAdd }) {
  const [filters, setFilters] = useState({ country: undefined, department: undefined, job_title: undefined });

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value || undefined };
    setFilters(newFilters);
    onFilter(newFilters);
  };

  const handleDelete = async (id) => {
    try {
      await onDelete(id);
      message.success("Employee deleted successfully");
    } catch {
      message.error("Failed to delete employee");
    }
  };

  const columns = [
    {
      title: "Name",
      dataIndex: "full_name",
      key: "full_name",
      sorter: true,
      width: 180,
      render: (text) => <strong>{text}</strong>,
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      width: 220,
      ellipsis: true,
    },
    {
      title: "Job Title",
      dataIndex: "job_title",
      key: "job_title",
      width: 160,
    },
    {
      title: "Department",
      dataIndex: "department",
      key: "department",
      width: 130,
      render: (dept) => <Tag color="blue">{dept}</Tag>,
    },
    {
      title: "Country",
      dataIndex: "country",
      key: "country",
      width: 120,
      render: (country) => <Tag color="green">{country}</Tag>,
    },
    {
      title: "Salary",
      dataIndex: "salary",
      key: "salary",
      width: 130,
      sorter: true,
      render: (salary) =>
        new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(salary),
    },
    {
      title: "Hire Date",
      dataIndex: "hire_date",
      key: "hire_date",
      width: 120,
      sorter: true,
    },
    {
      title: "Actions",
      key: "actions",
      width: 120,
      fixed: "right",
      render: (_, record) => (
        <Space>
          <Button type="link" icon={<EditOutlined />} onClick={() => onEdit(record)} />
          <Popconfirm title="Delete this employee?" onConfirm={() => handleDelete(record.id)} okText="Yes" cancelText="No">
            <Button type="link" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const handleTableChange = (pagination, _filters, sorter) => {
    onPageChange(pagination.current, pagination.pageSize, sorter.field, sorter.order === "ascend" ? "asc" : "desc");
  };

  return (
    <div>
      {/* Filters Row */}
      <div style={{ display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
        <Search
          placeholder="Search name, email, job title..."
          allowClear
          onSearch={onSearch}
          style={{ width: 300 }}
          prefix={<SearchOutlined />}
        />
        <Select
          placeholder="Filter by Country"
          allowClear
          style={{ width: 180 }}
          onChange={(val) => handleFilterChange("country", val)}
          options={COUNTRIES.map((c) => ({ label: c, value: c }))}
        />
        <Select
          placeholder="Filter by Department"
          allowClear
          style={{ width: 180 }}
          onChange={(val) => handleFilterChange("department", val)}
          options={DEPARTMENTS.map((d) => ({ label: d, value: d }))}
        />
        <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
          Add Employee
        </Button>
      </div>

      {/* Table */}
      <Table
        columns={columns}
        dataSource={employees}
        rowKey="id"
        loading={loading}
        onChange={handleTableChange}
        scroll={{ x: 1200 }}
        pagination={{
          current: meta?.current_page || 1,
          total: meta?.total_count || 0,
          pageSize: meta?.per_page || 25,
          showSizeChanger: true,
          showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} employees`,
          pageSizeOptions: ["10", "25", "50", "100"],
        }}
      />
    </div>
  );
}
