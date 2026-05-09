import { useEffect } from "react";
import { Modal, Form, Input, InputNumber, DatePicker, Select, message } from "antd";
import dayjs from "dayjs";

const COUNTRIES = ["India", "USA", "UK", "Germany", "Japan", "Canada", "Australia", "France", "Brazil", "Singapore"];
const DEPARTMENTS = ["Engineering", "Product", "Design", "Marketing", "Sales", "HR", "Finance", "Operations", "Legal", "Support"];
const JOB_TITLES = [
  "Software Engineer", "Senior Software Engineer", "Staff Engineer", "Engineering Manager",
  "Product Manager", "Senior Product Manager", "Designer", "Senior Designer",
  "Data Analyst", "Data Scientist", "DevOps Engineer", "QA Engineer",
  "Marketing Manager", "Sales Executive", "HR Manager", "Finance Analyst",
  "Operations Manager", "Legal Counsel", "Support Engineer", "Technical Lead"
];

export default function EmployeeForm({ open, employee, onSave, onCancel }) {
  const [form] = Form.useForm();
  const isEdit = !!employee;

  useEffect(() => {
    if (open) {
      if (employee) {
        form.setFieldsValue({
          ...employee,
          hire_date: employee.hire_date ? dayjs(employee.hire_date) : null,
        });
      } else {
        form.resetFields();
      }
    }
  }, [open, employee, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      values.hire_date = values.hire_date.format("YYYY-MM-DD");
      await onSave(values, employee?.id);
      message.success(isEdit ? "Employee updated!" : "Employee created!");
      form.resetFields();
    } catch (err) {
      if (err.errorFields) return; // validation error
      message.error("Something went wrong");
    }
  };

  return (
    <Modal
      title={isEdit ? "Edit Employee" : "Add New Employee"}
      open={open}
      onOk={handleSubmit}
      onCancel={onCancel}
      okText={isEdit ? "Update" : "Create"}
      width={600}
      destroyOnClose
    >
      <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
        <Form.Item name="full_name" label="Full Name" rules={[{ required: true, message: "Name is required" }]}>
          <Input placeholder="e.g. Rahul Sharma" maxLength={100} />
        </Form.Item>

        <div style={{ display: "flex", gap: 16 }}>
          <Form.Item name="email" label="Email" rules={[{ required: true, type: "email", message: "Valid email required" }]} style={{ flex: 1 }}>
            <Input placeholder="e.g. rahul@company.com" />
          </Form.Item>
          <Form.Item name="salary" label="Salary (USD)" rules={[{ required: true, message: "Salary is required" }]} style={{ flex: 1 }}>
            <InputNumber min={1} max={9999999} style={{ width: "100%" }} placeholder="e.g. 75000"
              formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
              parser={(value) => value.replace(/,/g, "")}
            />
          </Form.Item>
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          <Form.Item name="job_title" label="Job Title" rules={[{ required: true, message: "Job title required" }]} style={{ flex: 1 }}>
            <Select placeholder="Select job title" showSearch options={JOB_TITLES.map((j) => ({ label: j, value: j }))} />
          </Form.Item>
          <Form.Item name="department" label="Department" rules={[{ required: true, message: "Department required" }]} style={{ flex: 1 }}>
            <Select placeholder="Select department" options={DEPARTMENTS.map((d) => ({ label: d, value: d }))} />
          </Form.Item>
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          <Form.Item name="country" label="Country" rules={[{ required: true, message: "Country required" }]} style={{ flex: 1 }}>
            <Select placeholder="Select country" showSearch options={COUNTRIES.map((c) => ({ label: c, value: c }))} />
          </Form.Item>
          <Form.Item name="hire_date" label="Hire Date" rules={[{ required: true, message: "Hire date required" }]} style={{ flex: 1 }}>
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>
        </div>
      </Form>
    </Modal>
  );
}
