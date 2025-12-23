import React from "react";
import { Menu } from "antd";

const Sidebar: React.FC = () => {
  return (
    <div style={{ height: "100%", background: "#fff" }}>
      <Menu mode="inline" defaultSelectedKeys={["dashboard"]}>
        <Menu.Item key="dashboard">Dashboard</Menu.Item>
        <Menu.Item key="employees">Employees</Menu.Item>
        <Menu.Item key="reports">Reports</Menu.Item>
      </Menu>
    </div>
  );
};

export default Sidebar;
