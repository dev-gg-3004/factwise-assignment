import React from "react";
import { Layout } from "antd";
import Topbar from "./Topbar";
import Sidebar from "./Sidebar";

const { Sider, Content } = Layout;

type Props = {
  children: React.ReactNode;
};

const PageWrapper: React.FC<Props> = ({ children }) => {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider width={240} style={{ background: "#f7f7f7", paddingTop: 12 }}>
        <Sidebar />
      </Sider>
      <Layout>
        <Topbar />
        <Content style={{ padding: 16 }}>{children}</Content>
      </Layout>
    </Layout>
  );
};

export default PageWrapper;
