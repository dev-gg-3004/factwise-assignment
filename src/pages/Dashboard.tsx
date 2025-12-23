// src/pages/Dashboard.tsx
import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Modal, 
  Spin, 
  Button, 
  Row, 
  Col, 
  notification, 
  Empty,
  Radio,
  Space,
  Select,
  Card,
  Statistic
} from 'antd';
import { 
  ExportOutlined, 
  TableOutlined, 
  AppstoreOutlined,
  SortAscendingOutlined,
  TeamOutlined,
  CheckCircleOutlined,
  DollarOutlined,
  UserOutlined
} from '@ant-design/icons';

import { getEmployees } from '../services/dataService';
import { Employee, FilterState } from '../types/models';
import DataTable from '../components/antd/DataTable';
import EmployeeCard from '../components/widgets/EmployeeCard';
import FiltersPanel from '../components/widgets/FiltersPanel';

const { Option } = Select;

type ViewMode = 'grid' | 'cards';
type SortOption = 'name' | 'salary' | 'department';

const Dashboard: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<FilterState>({
    department: null,
    location: null,
    active: null,
    search: ''
  });

  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [sortBy, setSortBy] = useState<SortOption>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const navigate = useNavigate();

  // Fetch employees data
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setLoading(true);
        const data = await getEmployees();
        setEmployees(data);
        notification.success({
          message: 'Data Loaded',
          description: `Successfully loaded ${data.length} employees`,
          duration: 2,
        });
      } catch (error) {
        console.error('Error fetching employees:', error);
        notification.error({
          message: 'Error Loading Data',
          description: 'Failed to load employee data',
        });
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  // Calculate KPIs
  const totals = useMemo(() => {
    const total = employees.length;
    const active = employees.filter(e => e.isActive).length;
    const avgSalary = total ? Math.round(employees.reduce((s, e) => s + e.salary, 0) / total) : 0;
    return { total, active, avgSalary, inactive: total - active };
  }, [employees]);

  // Filter and sort employees
  const filteredRows = useMemo(() => {
    const searchTerm = filters.search.toLowerCase().trim();
    
    let filtered = employees.filter(employee => {
      // Filter by department
      if (filters.department && employee.department !== filters.department) {
        return false;
      }
      
      // Filter by location
      if (filters.location && employee.location !== filters.location) {
        return false;
      }
      
      // Filter by active status
      if (filters.active !== null && employee.isActive !== filters.active) {
        return false;
      }
      
      // Search across multiple fields
      if (searchTerm) {
        const searchableFields = [
          employee.firstName,
          employee.lastName,
          employee.email,
          employee.position,
          employee.department,
          employee.location,
          ...employee.skills
        ].join(' ').toLowerCase();
        
        if (!searchableFields.includes(searchTerm)) {
          return false;
        }
      }
      
      return true;
    });

    // Sorting logic
    filtered.sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'name':
          const nameA = `${a.firstName} ${a.lastName}`.toLowerCase();
          const nameB = `${b.firstName} ${b.lastName}`.toLowerCase();
          comparison = nameA.localeCompare(nameB);
          break;
        case 'salary':
          comparison = a.salary - b.salary;
          break;
        case 'department':
          comparison = a.department.localeCompare(b.department);
          break;
      }
      
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [employees, filters, sortBy, sortOrder]);

  // Export to CSV
  const exportCsv = () => {
    if (filteredRows.length === 0) {
      notification.warning({
        message: 'No Data',
        description: 'There is no data to export',
      });
      return;
    }

    // Create CSV content
    const headers = ['ID', 'First Name', 'Last Name', 'Email', 'Position', 'Department', 'Location', 'Salary', 'Status', 'Manager', 'Skills'];
    const csvRows = [
      headers.join(','),
      ...filteredRows.map(row => [
        row.id,
        `"${row.firstName}"`,
        `"${row.lastName}"`,
        `"${row.email}"`,
        `"${row.position}"`,
        `"${row.department}"`,
        `"${row.location}"`,
        row.salary,
        row.isActive ? 'Active' : 'Inactive',
        row.manager ? `"${row.manager}"` : '',
        `"${row.skills.join(', ')}"`
      ].join(','))
    ];

    const csvString = csvRows.join('\n');
    const blob = new Blob([csvString], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `employees_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    
    notification.success({
      message: 'Export Successful',
      description: 'CSV file downloaded successfully',
      duration: 2,
    });
  };

  const toggleSortOrder = () => {
    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
  };

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '60vh' 
      }}>
        <Spin size="large" tip="Loading employee data..." />
      </div>
    );
  }

  return (
    <div style={{ padding: '0 24px' }}>
      <h1 style={{ marginBottom: 24 }}>Employee Dashboard</h1>
      
      {/* KPI Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Total Employees"
              value={totals.total}
              prefix={<TeamOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Active Employees"
              value={totals.active}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Average Salary"
              value={totals.avgSalary}
              prefix={<DollarOutlined />}
              valueStyle={{ color: '#722ed1' }}
              formatter={value => `$${Number(value).toLocaleString()}`}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Inactive Employees"
              value={totals.inactive}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#fa8c16' }}
            />
          </Card>
        </Col>
      </Row>
      
      {/* Filters Panel */}
      <FiltersPanel employees={employees} filters={filters} onChange={setFilters} />
      
      {/* Table/Cards Controls */}
      <Row justify="space-between" align="middle" style={{ margin: '24px 0 16px' }}>
        <Col>
          <h3 style={{ margin: 0 }}>
            Employees ({filteredRows.length} of {employees.length})
          </h3>
        </Col>
        
        <Col>
          <Space>
            <Space style={{ marginRight: 16 }}>
              <span style={{ marginRight: 8 }}>Sort by:</span>
              <Select 
                value={sortBy} 
                onChange={setSortBy}
                style={{ width: 120 }}
              >
                <Option value="name">Name</Option>
                <Option value="salary">Salary</Option>
                <Option value="department">Department</Option>
              </Select>
              <Button 
                icon={<SortAscendingOutlined />} 
                onClick={toggleSortOrder}
                type={sortOrder === 'asc' ? 'primary' : 'default'}
              >
                {sortOrder === 'asc' ? 'Asc' : 'Desc'}
              </Button>
            </Space>
            
            <Radio.Group 
              value={viewMode} 
              onChange={e => setViewMode(e.target.value)}
              buttonStyle="solid"
            >
              <Radio.Button value="grid">
                <TableOutlined /> Table
              </Radio.Button>
              <Radio.Button value="cards">
                <AppstoreOutlined /> Cards
              </Radio.Button>
            </Radio.Group>
            
            <Button 
              onClick={exportCsv} 
              type="primary" 
              icon={<ExportOutlined />}
              disabled={filteredRows.length === 0}
            >
              Export CSV
            </Button>
          </Space>
        </Col>
      </Row>
      
      {/* Data Display */}
      {filteredRows.length === 0 ? (
        <Empty
          description="No employees match the current filters"
          style={{ padding: '48px 0' }}
        />
      ) : viewMode === 'grid' ? (
        <DataTable
          data={filteredRows}
          loading={loading}
          onRowClick={setSelectedEmployee}
        />
      ) : (
        <Row gutter={[16, 16]}>
          {filteredRows.map(employee => (
            <Col key={employee.id} xs={24} sm={12} md={8} lg={6} xl={4}>
              <EmployeeCard 
                employee={employee} 
                onViewDetails={setSelectedEmployee}
              />
            </Col>
          ))}
        </Row>
      )}
      
      {/* Employee Detail Modal */}
      <Modal
        open={!!selectedEmployee}
        title={
          selectedEmployee 
            ? `${selectedEmployee.firstName} ${selectedEmployee.lastName}`
            : ''
        }
        footer={[
          <Button key="back" onClick={() => setSelectedEmployee(null)}>
            Close
          </Button>,
          <Button
            key="details"
            type="primary"
            onClick={() => {
              if (selectedEmployee) {
                navigate(`/employees/${selectedEmployee.id}`);
                setSelectedEmployee(null);
              }
            }}
          >
            View Full Profile
          </Button>
        ]}
        onCancel={() => setSelectedEmployee(null)}
        width={600}
      >
        {selectedEmployee && (
          <div style={{ padding: '16px 0' }}>
            <Row gutter={[16, 16]}>
              <Col span={12}>
                <p><strong>Position:</strong> {selectedEmployee.position}</p>
              </Col>
              <Col span={12}>
                <p><strong>Department:</strong> {selectedEmployee.department}</p>
              </Col>
              <Col span={12}>
                <p><strong>Email:</strong> {selectedEmployee.email}</p>
              </Col>
              <Col span={12}>
                <p><strong>Location:</strong> {selectedEmployee.location}</p>
              </Col>
              <Col span={12}>
                <p><strong>Salary:</strong> ${selectedEmployee.salary.toLocaleString()}</p>
              </Col>
              <Col span={12}>
                <p>
                  <strong>Status:</strong> 
                  <span style={{ 
                    color: selectedEmployee.isActive ? 'green' : 'red',
                    marginLeft: 8
                  }}>
                    {selectedEmployee.isActive ? 'Active' : 'Inactive'}
                  </span>
                </p>
              </Col>
              <Col span={12}>
                <p><strong>Manager:</strong> {selectedEmployee.manager ?? '—'}</p>
              </Col>
              <Col span={24}>
                <p><strong>Skills:</strong></p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {selectedEmployee.skills.map((skill, index) => (
                    <span 
                      key={index}
                      style={{
                        backgroundColor: '#f0f0f0',
                        padding: '4px 8px',
                        borderRadius: 4,
                        fontSize: 12
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Col>
            </Row>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Dashboard;