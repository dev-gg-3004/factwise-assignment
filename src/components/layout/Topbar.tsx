import React from "react";
import { Row, Col, Typography } from "antd";

const { Title } = Typography;

export const Topbar: React.FC = () => {
  return (
    <div style={{ padding: 12, background: "#fff", borderBottom: "1px solid #eee" }}>
      <Row justify="space-between" align="middle">
        <Col>
          <Title level={4} style={{ margin: 0 }}>
            FactWise — Dashboard
          </Title>
        </Col>
        <Col>
          {/* Placeholder for user/avatar / actions */}
          <div style={{ opacity: 0.9 }}>Welcome — Candidate</div>
        </Col>
      </Row>
    </div>
  );
};
export default Topbar;
