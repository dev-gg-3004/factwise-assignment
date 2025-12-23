import React from "react";
import { Card, Row, Col, Statistic } from "antd";
import { 
  DollarOutlined, 
  TeamOutlined, 
  CheckCircleOutlined,
  UserOutlined 
} from "@ant-design/icons";

interface KPIProps {
  total: number;
  active: number;
  avgSalary: number;
}

const KPI: React.FC<KPIProps> = ({ total, active, avgSalary }) => {
  const inactive = total - active;
  const activePercentage = total > 0 ? Math.round((active / total) * 100) : 0;

  return (
    <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
      <Col xs={24} sm={12} lg={6}>
        <Card>
          <Statistic
            title="Total Employees"
            value={total}
            prefix={<TeamOutlined />}
            valueStyle={{ color: "#1890ff" }}
          />
        </Card>
      </Col>

      <Col xs={24} sm={12} lg={6}>
        <Card>
          <Statistic
            title="Active Employees"
            value={active}
            prefix={<CheckCircleOutlined />}
            valueStyle={{ color: "#52c41a" }}
            suffix={`(${activePercentage}%)`}
          />
        </Card>
      </Col>

      <Col xs={24} sm={12} lg={6}>
        <Card>
          <Statistic
            title="Average Salary"
            value={avgSalary}
            prefix={<DollarOutlined />}
            valueStyle={{ color: "#722ed1" }}
            formatter={(value) => `$${Number(value).toLocaleString()}`}
          />
        </Card>
      </Col>

      <Col xs={24} sm={12} lg={6}>
        <Card>
          <Statistic
            title="Inactive Employees"
            value={inactive}
            prefix={<UserOutlined />}
            valueStyle={{ color: "#fa8c16" }}
          />
        </Card>
      </Col>
    </Row>
  );
};

export default KPI;