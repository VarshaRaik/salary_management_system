import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { Layout, Menu, ConfigProvider, theme } from "antd";
import { TeamOutlined, DashboardOutlined } from "@ant-design/icons";
import EmployeesPage from "./pages/EmployeesPage";
import DashboardPage from "./pages/DashboardPage";
import "./App.css";

const { Header, Content, Footer } = Layout;

function AppLayout() {
  const location = useLocation();

  const menuItems = [
    { key: "/", icon: <DashboardOutlined />, label: <Link to="/">Dashboard</Link> },
    { key: "/employees", icon: <TeamOutlined />, label: <Link to="/employees">Employees</Link> },
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header style={{ display: "flex", alignItems: "center" }}>
        <div style={{ color: "#fff", fontSize: 18, fontWeight: "bold", marginRight: 40 }}>
          💰 Salary Management
        </div>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={menuItems}
          style={{ flex: 1 }}
        />
      </Header>
      <Content style={{ padding: "24px 48px" }}>
        <div style={{ background: "#fff", padding: 24, borderRadius: 8, minHeight: "80vh" }}>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/employees" element={<EmployeesPage />} />
          </Routes>
        </div>
      </Content>
      <Footer style={{ textAlign: "center" }}>
        Salary Management System ©2026
      </Footer>
    </Layout>
  );
}

export default function App() {
  return (
    <ConfigProvider theme={{ algorithm: theme.defaultAlgorithm }}>
      <Router>
        <AppLayout />
      </Router>
    </ConfigProvider>
  );
}
