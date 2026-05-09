import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { Layout, Menu, ConfigProvider, theme, Button, Space, Typography } from "antd";
import { TeamOutlined, DashboardOutlined, LogoutOutlined, UserOutlined } from "@ant-design/icons";
import EmployeesPage from "./pages/EmployeesPage";
import DashboardPage from "./pages/DashboardPage";
import LoginPage from "./pages/LoginPage";
import "./App.css";

const { Header, Content, Footer } = Layout;
const { Text } = Typography;

function AppLayout({ user, onLogout }) {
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
        <Space>
          <UserOutlined style={{ color: "#fff" }} />
          <Text style={{ color: "#fff" }}>{user?.name}</Text>
          <Button type="text" icon={<LogoutOutlined />} onClick={onLogout}
            style={{ color: "#fff" }}>
            Logout
          </Button>
        </Space>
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
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");
    if (savedUser && token) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  if (!user) {
    return (
      <ConfigProvider theme={{ algorithm: theme.defaultAlgorithm }}>
        <LoginPage onLogin={handleLogin} />
      </ConfigProvider>
    );
  }

  return (
    <ConfigProvider theme={{ algorithm: theme.defaultAlgorithm }}>
      <Router>
        <AppLayout user={user} onLogout={handleLogout} />
      </Router>
    </ConfigProvider>
  );
}
