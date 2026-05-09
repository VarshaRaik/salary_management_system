import { useState } from "react";
import { Form, Input, Button, Card, Typography, message, Tabs } from "antd";
import { UserOutlined, LockOutlined, MailOutlined } from "@ant-design/icons";
import { login, signup } from "../services/api";

const { Title } = Typography;

export default function LoginPage({ onLogin }) {
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("login");

  const handleLogin = async (values) => {
    setLoading(true);
    try {
      const data = await login(values.email, values.password);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      message.success(`Welcome back, ${data.user.name}!`);
      onLogin(data.user);
    } catch (err) {
      message.error(err.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (values) => {
    setLoading(true);
    try {
      const data = await signup(values);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      message.success(`Welcome, ${data.user.name}!`);
      onLogin(data.user);
    } catch (err) {
      message.error(err.response?.data?.errors?.join(", ") || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  const items = [
    {
      key: "login",
      label: "Login",
      children: (
        <Form onFinish={handleLogin} layout="vertical" size="large">
          <Form.Item name="email" rules={[{ required: true, type: "email", message: "Valid email required" }]}>
            <Input prefix={<MailOutlined />} placeholder="Email" />
          </Form.Item>
          <Form.Item name="password" rules={[{ required: true, message: "Password required" }]}>
            <Input.Password prefix={<LockOutlined />} placeholder="Password" />
          </Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} block>
            Login
          </Button>
        </Form>
      ),
    },
    {
      key: "signup",
      label: "Sign Up",
      children: (
        <Form onFinish={handleSignup} layout="vertical" size="large">
          <Form.Item name="name" rules={[{ required: true, message: "Name required" }]}>
            <Input prefix={<UserOutlined />} placeholder="Full Name" />
          </Form.Item>
          <Form.Item name="email" rules={[{ required: true, type: "email", message: "Valid email required" }]}>
            <Input prefix={<MailOutlined />} placeholder="Email" />
          </Form.Item>
          <Form.Item name="password" rules={[{ required: true, min: 6, message: "Min 6 characters" }]}>
            <Input.Password prefix={<LockOutlined />} placeholder="Password" />
          </Form.Item>
          <Form.Item name="password_confirmation" rules={[{ required: true, message: "Confirm password" }]}>
            <Input.Password prefix={<LockOutlined />} placeholder="Confirm Password" />
          </Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} block>
            Sign Up
          </Button>
        </Form>
      ),
    },
  ];

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "#f0f2f5" }}>
      <Card style={{ width: 420, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
        <Title level={3} style={{ textAlign: "center", marginBottom: 8 }}>💰 Salary Manager</Title>
        <p style={{ textAlign: "center", color: "#888", marginBottom: 24 }}>HR Management Portal</p>
        <Tabs activeKey={activeTab} onChange={setActiveTab} items={items} centered />
      </Card>
    </div>
  );
}
