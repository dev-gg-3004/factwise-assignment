// src/components/antd/DataTable.tsx
import React from 'react';
import { Table, TableProps, Tag, Tooltip } from 'antd';
import type { ColumnType } from 'antd/es/table';
import { Employee } from '../../types/models';

interface DataTableProps {
  data: Employee[];
  loading?: boolean;
  onRowClick: (record: Employee) => void;
}

const DataTable: React.FC<DataTableProps> = ({ data, loading = false, onRowClick }) => {
  // Define columns for Ant Design Table
  const columns: ColumnType<Employee>[] = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
      sorter: (a, b) => a.id - b.id,
    },
    {
      title: 'First Name',
      dataIndex: 'firstName',
      key: 'firstName',
      width: 120,
      sorter: (a, b) => a.firstName.localeCompare(b.firstName),
    },
    {
      title: 'Last Name',
      dataIndex: 'lastName',
      key: 'lastName',
      width: 120,
      sorter: (a, b) => a.lastName.localeCompare(b.lastName),
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      width: 200,
      ellipsis: {
        showTitle: false,
      },
      render: (email: string) => (
        <Tooltip title={email}>
          <span style={{ cursor: 'pointer' }}>{email}</span>
        </Tooltip>
      ),
    },
    {
      title: 'Position',
      dataIndex: 'position',
      key: 'position',
      width: 150,
      filters: Array.from(new Set(data.map(e => e.position))).map(pos => ({
        text: pos,
        value: pos,
      })),
      onFilter: (value, record) => record.position === value,
    },
    {
      title: 'Department',
      dataIndex: 'department',
      key: 'department',
      width: 150,
      filters: Array.from(new Set(data.map(e => e.department))).map(dept => ({
        text: dept,
        value: dept,
      })),
      onFilter: (value, record) => record.department === value,
    },
    {
      title: 'Location',
      dataIndex: 'location',
      key: 'location',
      width: 120,
      filters: Array.from(new Set(data.map(e => e.location))).map(loc => ({
        text: loc,
        value: loc,
      })),
      onFilter: (value, record) => record.location === value,
    },
    {
      title: 'Salary',
      dataIndex: 'salary',
      key: 'salary',
      width: 120,
      sorter: (a, b) => a.salary - b.salary,
      render: (salary: number) => `$${salary.toLocaleString()}`,
    },
    {
      title: 'Status',
      dataIndex: 'isActive',
      key: 'isActive',
      width: 100,
      filters: [
        { text: 'Active', value: true },
        { text: 'Inactive', value: false },
      ],
      onFilter: (value, record) => record.isActive === value,
      render: (isActive: boolean) => (
        <Tag color={isActive ? 'green' : 'red'}>
          {isActive ? 'Active' : 'Inactive'}
        </Tag>
      ),
    },
    {
      title: 'Skills',
      dataIndex: 'skills',
      key: 'skills',
      width: 200,
      render: (skills: string[]) => (
        <Tooltip title={skills.join(', ')}>
          <div style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: 4,
            maxWidth: 200 
          }}>
            {skills.slice(0, 2).map((skill, idx) => (
              <Tag key={idx} style={{ fontSize: 10, margin: 0 }}>
                {skill}
              </Tag>
            ))}
            {skills.length > 2 && (
              <Tag style={{ fontSize: 10 }}>+{skills.length - 2}</Tag>
            )}
          </div>
        </Tooltip>
      ),
    },
  ];

  // Handle row click
  const handleRow: TableProps<Employee>['onRow'] = (record) => ({
    onClick: () => onRowClick(record),
    onDoubleClick: () => onRowClick(record),
    style: { cursor: 'pointer' },
  });

  return (
    <Table<Employee>
      columns={columns}
      dataSource={data.map(item => ({ ...item, key: item.id }))}
      loading={loading}
      onRow={handleRow}
      pagination={{
        pageSize: 10,
        showSizeChanger: true,
        showQuickJumper: true,
        showTotal: (total, range) => 
          `${range[0]}-${range[1]} of ${total} items`,
      }}
      scroll={{ x: 'max-content' }}
      size="middle"
      bordered
      style={{ 
        marginTop: 16,
        boxShadow: '0 1px 2px 0 rgba(0,0,0,.03)',
      }}
    />
  );
};

export default DataTable;