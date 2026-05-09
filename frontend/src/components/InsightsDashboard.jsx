import { useState, useEffect } from "react";
import { Card, Row, Col, Statistic, Table, Select, Spin, Typography } from "antd";
import { TeamOutlined, DollarOutlined, GlobalOutlined, BankOutlined } from "@ant-design/icons";
import { getSummary, getInsightsByCountry, getInsightsByJobTitle, getInsightsByDepartment, getHeadcount } from "../services/api";

const { Title } = Typography;

const formatCurrency = (val) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(val || 0);

export default function InsightsDashboard() {
  const [summary, setSummary] = useState(null);
  const [countryStats, setCountryStats] = useState([]);
  const [deptStats, setDeptStats] = useState([]);
  const [headcount, setHeadcount] = useState([]);
  const [jobTitleStats, setJobTitleStats] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [summaryRes, countryRes, deptRes, headcountRes] = await Promise.all([
        getSummary(),
        getInsightsByCountry(),
        getInsightsByDepartment(),
        getHeadcount(),
      ]);
      setSummary(summaryRes.insights);
      setCountryStats(countryRes.insights);
      setDeptStats(deptRes.insights);
      setHeadcount(headcountRes.insights);
    } catch (err) {
      console.error("Failed to load insights", err);
    } finally {
      setLoading(false);
    }
  };

  const loadJobTitleStats = async (country) => {
    setSelectedCountry(country);
    if (country) {
      const res = await getInsightsByJobTitle({ country });
      setJobTitleStats(res.insights);
    } else {
      setJobTitleStats([]);
    }
  };

  if (loading) return <Spin size="large" style={{ display: "block", margin: "100px auto" }} />;

  const countryColumns = [
    { title: "Country", dataIndex: "country", key: "country" },
    { title: "Employees", dataIndex: "employee_count", key: "employee_count", sorter: (a, b) => a.employee_count - b.employee_count },
    { title: "Avg Salary", dataIndex: "avg_salary", key: "avg_salary", render: (v) => formatCurrency(v), sorter: (a, b) => a.avg_salary - b.avg_salary },
    { title: "Min Salary", dataIndex: "min_salary", key: "min_salary", render: (v) => formatCurrency(v) },
    { title: "Max Salary", dataIndex: "max_salary", key: "max_salary", render: (v) => formatCurrency(v) },
    { title: "Total Payroll", dataIndex: "total_salary", key: "total_salary", render: (v) => formatCurrency(v) },
  ];

  const deptColumns = [
    { title: "Department", dataIndex: "department", key: "department" },
    { title: "Employees", dataIndex: "employee_count", key: "employee_count", sorter: (a, b) => a.employee_count - b.employee_count },
    { title: "Avg Salary", dataIndex: "avg_salary", key: "avg_salary", render: (v) => formatCurrency(v), sorter: (a, b) => a.avg_salary - b.avg_salary },
    { title: "Min Salary", dataIndex: "min_salary", key: "min_salary", render: (v) => formatCurrency(v) },
    { title: "Max Salary", dataIndex: "max_salary", key: "max_salary", render: (v) => formatCurrency(v) },
  ];

  const jobTitleColumns = [
    { title: "Job Title", dataIndex: "job_title", key: "job_title" },
    { title: "Country", dataIndex: "country", key: "country" },
    { title: "Employees", dataIndex: "employee_count", key: "employee_count" },
    { title: "Avg Salary", dataIndex: "avg_salary", key: "avg_salary", render: (v) => formatCurrency(v) },
    { title: "Min Salary", dataIndex: "min_salary", key: "min_salary", render: (v) => formatCurrency(v) },
    { title: "Max Salary", dataIndex: "max_salary", key: "max_salary", render: (v) => formatCurrency(v) },
  ];

  return (
    <div>
      <Title level={3}>📊 Organization Summary</Title>

      {/* Summary Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic title="Total Employees" value={summary?.total_employees} prefix={<TeamOutlined />} />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic title="Average Salary" value={summary?.avg_salary} prefix={<DollarOutlined />} precision={0}
              formatter={(val) => formatCurrency(val)} />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic title="Countries" value={summary?.total_countries} prefix={<GlobalOutlined />} />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic title="Total Payroll" value={summary?.total_payroll} prefix={<BankOutlined />} precision={0}
              formatter={(val) => formatCurrency(val)} />
          </Card>
        </Col>
      </Row>

      {/* Salary Range Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12}>
          <Card>
            <Statistic title="Minimum Salary" value={summary?.min_salary} prefix={<DollarOutlined />}
              formatter={(val) => formatCurrency(val)} valueStyle={{ color: "#cf1322" }} />
          </Card>
        </Col>
        <Col xs={24} sm={12}>
          <Card>
            <Statistic title="Maximum Salary" value={summary?.max_salary} prefix={<DollarOutlined />}
              formatter={(val) => formatCurrency(val)} valueStyle={{ color: "#3f8600" }} />
          </Card>
        </Col>
      </Row>

      {/* Country-wise Stats */}
      <Card title="🌍 Salary by Country" style={{ marginBottom: 24 }}>
        <Table columns={countryColumns} dataSource={countryStats} rowKey="country" pagination={false} size="middle" />
      </Card>

      {/* Department-wise Stats */}
      <Card title="🏢 Salary by Department" style={{ marginBottom: 24 }}>
        <Table columns={deptColumns} dataSource={deptStats} rowKey="department" pagination={false} size="middle" />
      </Card>

      {/* Job Title Stats by Country */}
      <Card title="💼 Average Salary by Job Title in a Country" style={{ marginBottom: 24 }}>
        <Select
          placeholder="Select a country"
          allowClear
          style={{ width: 250, marginBottom: 16 }}
          onChange={loadJobTitleStats}
          options={headcount.map((h) => ({ label: `${h.country} (${h.employee_count})`, value: h.country }))}
        />
        {jobTitleStats.length > 0 && (
          <Table columns={jobTitleColumns} dataSource={jobTitleStats} rowKey={(r) => `${r.job_title}-${r.country}`} pagination={false} size="middle" />
        )}
      </Card>
    </div>
  );
}
