import React from "react";
import { Layout } from "antd";

const { Content } = Layout;

interface LayoutWrapperProps {
  children: React.ReactNode;
}

const LayoutWrapper: React.FC<LayoutWrapperProps> = ({ children }) => {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Content style={{ padding: "24px", background: "#f0f2f5" }}>
        <div style={{ 
          background: "#fff", 
          padding: 24, 
          borderRadius: 8,
          minHeight: "calc(100vh - 48px)"
        }}>
          {children}
        </div>
      </Content>
    </Layout>
  );
};

export default LayoutWrapper;