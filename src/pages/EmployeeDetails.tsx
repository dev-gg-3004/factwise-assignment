// src/pages/EmployeeDetails.tsx
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Card, 
  Button, 
  Row, 
  Col, 
  Tag, 
  Descriptions, 
  Divider, 
  Spin,
  Avatar,
  List
} from 'antd';
import { 
  ArrowLeftOutlined, 
  MailOutlined, 
  EnvironmentOutlined, 
  DollarOutlined, 
  TeamOutlined,
  SafetyCertificateOutlined
} from '@ant-design/icons';
import { getEmployeeById } from '../services/dataService';
import { useEffect, useState } from 'react';

const EmployeeDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmployee = async () => {
      if (id) {
        try {
          const employeeId = parseInt(id);
          const emp = getEmployeeById(employeeId);
          setEmployee(emp);
        } catch (error) {
          console.error('Error fetching employee:', error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchEmployee();
  }, [id]);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 0' }}>
        <Spin size="large" tip="Loading employee data..." />
      </div>
    );
  }

  if (!employee) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 0' }}>
        <h2>Employee not found</h2>
        <Button type="primary" onClick={() => navigate('/dashboard')}>
          Back to Dashboard
        </Button>
      </div>
    );
  }

  const getInitials = () => {
    return `${employee.firstName.charAt(0)}${employee.lastName.charAt(0)}`.toUpperCase();
  };

  return (
    <div style={{ padding: 24, maxWidth: 1200, margin: '0 auto' }}>
      <Button 
        onClick={() => navigate('/dashboard')} 
        icon={<ArrowLeftOutlined />}
        style={{ marginBottom: 24 }}
      >
        Back to Dashboard
      </Button>
      
      <Card>
        {/* Header with Avatar */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 24, 
          marginBottom: 32 
        }}>
          <Avatar 
            size={100}
            style={{ 
              backgroundColor: employee.isActive ? '#1890ff' : '#d9d9d9',
              color: '#fff',
              fontSize: 36,
              fontWeight: 'bold'
            }}
          >
            {getInitials()}
          </Avatar>
          
          <div style={{ flex: 1 }}>
            <h1 style={{ margin: 0, fontSize: 32 }}>
              {employee.firstName} {employee.lastName}
            </h1>
            <p style={{ 
              margin: '8px 0 0 0', 
              fontSize: 18, 
              color: '#666',
              fontWeight: 500
            }}>
              {employee.position}
            </p>
            <div style={{ marginTop: 12 }}>
              <Tag 
                color={employee.isActive ? 'green' : 'red'}
                style={{ fontSize: 14, padding: '4px 12px' }}
              >
                {employee.isActive ? 'Active' : 'Inactive'}
              </Tag>
              <Tag 
                color="blue"
                style={{ fontSize: 14, padding: '4px 12px', marginLeft: 8 }}
              >
                {employee.department}
              </Tag>
              <Tag 
                color="geekblue"
                style={{ fontSize: 14, padding: '4px 12px', marginLeft: 8 }}
              >
                {employee.location}
              </Tag>
            </div>
          </div>
        </div>

        <Divider />

        {/* Employee Details */}
        <Row gutter={[32, 32]}>
          <Col xs={24} md={12}>
            <h3 style={{ marginBottom: 16 }}>Personal Information</h3>
            <Descriptions bordered column={1} size="middle">
              <Descriptions.Item label="Email">
                <MailOutlined style={{ marginRight: 8 }} />
                {employee.email}
              </Descriptions.Item>
              <Descriptions.Item label="Location">
                <EnvironmentOutlined style={{ marginRight: 8 }} />
                {employee.location}
              </Descriptions.Item>
              <Descriptions.Item label="Salary">
                <DollarOutlined style={{ marginRight: 8 }} />
                ${employee.salary.toLocaleString()}
              </Descriptions.Item>
              <Descriptions.Item label="Manager">
                <TeamOutlined style={{ marginRight: 8 }} />
                {employee.manager || 'Not assigned'}
              </Descriptions.Item>
            </Descriptions>
          </Col>
          
          <Col xs={24} md={12}>
            <h3 style={{ marginBottom: 16 }}>Skills & Expertise</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {employee.skills.map((skill: string, index: number) => (
                <Tag 
                  key={index} 
                  color="blue"
                  style={{ 
                    padding: '8px 16px', 
                    fontSize: 14,
                    borderRadius: 20
                  }}
                >
                  <SafetyCertificateOutlined style={{ marginRight: 6 }} />
                  {skill}
                </Tag>
              ))}
            </div>
            
            <Divider />
            
            <h3 style={{ marginBottom: 16 }}>Additional Information</h3>
            <List size="small" bordered>
              <List.Item>
                <strong>Employee ID:</strong> {employee.id}
              </List.Item>
              <List.Item>
                <strong>Status:</strong> 
                <Tag 
                  color={employee.isActive ? 'green' : 'red'} 
                  style={{ marginLeft: 8 }}
                >
                  {employee.isActive ? 'Active Employee' : 'Inactive Employee'}
                </Tag>
              </List.Item>
              <List.Item>
                <strong>Department:</strong> {employee.department}
              </List.Item>
              <List.Item>
                <strong>Position Level:</strong> {employee.position}
              </List.Item>
            </List>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default EmployeeDetails;