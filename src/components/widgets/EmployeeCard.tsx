import React from "react";
import { Card, Tag, Button, Avatar, Space, Tooltip } from "antd";
import { 
  MailOutlined, 
  EnvironmentOutlined, 
  DollarOutlined,
  EyeOutlined,
  TeamOutlined
} from "@ant-design/icons";
import { Employee } from "../../types/models";
import { useNavigate } from "react-router-dom";

interface EmployeeCardProps {
  employee: Employee;
  onViewDetails: (employee: Employee) => void;
}

const MinimalistEmployeeCard: React.FC<EmployeeCardProps> = ({ employee, onViewDetails }) => {
  const navigate = useNavigate();

  const getInitials = () => {
    return `${employee.firstName.charAt(0)}${employee.lastName.charAt(0)}`.toUpperCase();
  };

  return (
    <Card
      style={{ 
        width: "100%", 
        borderRadius: 8,
        border: "1px solid #f0f0f0",
        boxShadow: "0 1px 2px rgba(0, 0, 0, 0.03)",
        transition: "all 0.2s",
        cursor: "pointer"
      }}
      hoverable
      onClick={() => onViewDetails(employee)}
      bodyStyle={{ padding: 16 }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 16 }}>
        <Avatar 
          size={48}
          style={{ 
            backgroundColor: employee.isActive ? "#1890ff" : "#d9d9d9",
            color: "#fff",
            fontWeight: "bold"
          }}
        >
          {getInitials()}
        </Avatar>
        
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <h4 style={{ margin: 0, fontSize: 16, fontWeight: 500 }}>
                {employee.firstName} {employee.lastName}
              </h4>
              <p style={{ 
                margin: "4px 0", 
                fontSize: 12, 
                color: "#666",
                fontWeight: 500
              }}>
                {employee.position}
              </p>
            </div>
            <Tag color={employee.isActive ? "green" : "default"} style={{ fontSize: 10 }}>
              {employee.isActive ? "Active" : "Inactive"}
            </Tag>
          </div>
          
          <div style={{ marginTop: 8 }}>
            <Space wrap size={[4, 4]} style={{ marginBottom: 8 }}>
              <Tag style={{ fontSize: 10, margin: 0 }}>{employee.department}</Tag>
              <Tag style={{ fontSize: 10, margin: 0 }}>{employee.location}</Tag>
            </Space>
            
            <div style={{ 
              fontSize: 12, 
              color: "#666",
              display: "flex",
              alignItems: "center",
              gap: 12
            }}>
              <Tooltip title="Email">
                <span>
                  <MailOutlined style={{ marginRight: 4 }} />
                  {employee.email.split('@')[0].slice(0, 10)}...
                </span>
              </Tooltip>
              <Tooltip title="Salary">
                <span>
                  <DollarOutlined style={{ marginRight: 4 }} />
                  ${(employee.salary / 1000).toFixed(0)}k
                </span>
              </Tooltip>
            </div>
          </div>
        </div>
      </div>
      
      {/* Skills */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 11, color: "#999", marginBottom: 4 }}>
          Skills:
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
          {employee.skills.slice(0, 2).map((skill, index) => (
            <span 
              key={index}
              style={{
                fontSize: 10,
                backgroundColor: "#f5f5f5",
                padding: "2px 6px",
                borderRadius: 10,
                color: "#666"
              }}
            >
              {skill}
            </span>
          ))}
          {employee.skills.length > 2 && (
            <span 
              style={{
                fontSize: 10,
                backgroundColor: "#e6f7ff",
                padding: "2px 6px",
                borderRadius: 10,
                color: "#1890ff"
              }}
            >
              +{employee.skills.length - 2}
            </span>
          )}
        </div>
      </div>
      
      {/* Actions */}
      <div style={{ 
        display: "flex", 
        justifyContent: "space-between",
        borderTop: "1px solid #f0f0f0",
        paddingTop: 12
      }}>
        <Button 
          type="text" 
          size="small"
          onClick={(e) => {
            e.stopPropagation();
            onViewDetails(employee);
          }}
          style={{ fontSize: 12 }}
        >
          Quick View
        </Button>
        <Button 
          type="link" 
          size="small"
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/employees/${employee.id}`);
          }}
          style={{ fontSize: 12 }}
        >
          Full Profile <EyeOutlined />
        </Button>
      </div>
    </Card>
  );
};

export default React.memo(MinimalistEmployeeCard);