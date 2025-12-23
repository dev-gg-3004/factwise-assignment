import React from "react";
import { Select, Input, Row, Col, Switch, Tag } from "antd";
import { FilterState } from "../../types/models";
import { Employee } from "../../types/models";
import { getUniqueDepartments, getUniqueLocations } from "../../services/dataService";

const { Option } = Select;
const { Search } = Input;

interface FiltersPanelProps {
  employees: Employee[];
  filters: FilterState;
  onChange: (filters: FilterState) => void;
}

const FiltersPanel: React.FC<FiltersPanelProps> = ({ 
  employees, 
  filters, 
  onChange 
}) => {
  const departments = getUniqueDepartments(employees);
  const locations = getUniqueLocations(employees);

  const handleChange = (key: keyof FilterState, value: any) => {
    onChange({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    onChange({
      department: null,
      location: null,
      active: null,
      search: ""
    });
  };

  const hasActiveFilters = 
    filters.department || 
    filters.location || 
    filters.active !== null || 
    filters.search;

  return (
    <div style={{ padding: 16, background: "#fafafa", borderRadius: 8 }}>
      <Row gutter={[16, 16]} align="middle">
        <Col xs={24} sm={6}>
          <div style={{ marginBottom: 4 }}>
            <small>Department</small>
          </div>
          <Select
            placeholder="All Departments"
            style={{ width: "100%" }}
            value={filters.department}
            onChange={(value) => handleChange("department", value)}
            allowClear
          >
            {departments.map(dept => (
              <Option key={dept} value={dept}>{dept}</Option>
            ))}
          </Select>
        </Col>

        <Col xs={24} sm={6}>
          <div style={{ marginBottom: 4 }}>
            <small>Location</small>
          </div>
          <Select
            placeholder="All Locations"
            style={{ width: "100%" }}
            value={filters.location}
            onChange={(value) => handleChange("location", value)}
            allowClear
          >
            {locations.map(loc => (
              <Option key={loc} value={loc}>{loc}</Option>
            ))}
          </Select>
        </Col>

        <Col xs={24} sm={4}>
          <div style={{ marginBottom: 4 }}>
            <small>Status</small>
          </div>
          <Select
            placeholder="All Status"
            style={{ width: "100%" }}
            value={filters.active === null ? null : filters.active ? "active" : "inactive"}
            onChange={(value) => {
              if (value === "active") handleChange("active", true);
              else if (value === "inactive") handleChange("active", false);
              else handleChange("active", null);
            }}
            allowClear
          >
            <Option value="active">Active</Option>
            <Option value="inactive">Inactive</Option>
          </Select>
        </Col>

        <Col xs={24} sm={6}>
          <div style={{ marginBottom: 4 }}>
            <small>Search</small>
          </div>
          <Search
            placeholder="Search by name, email, or position..."
            value={filters.search}
            onChange={(e) => handleChange("search", e.target.value)}
            allowClear
          />
        </Col>

        <Col xs={24} sm={2}>
          {hasActiveFilters && (
            <div style={{ textAlign: "center" }}>
              <a onClick={clearFilters} style={{ color: "#1890ff" }}>
                Clear All
              </a>
            </div>
          )}
        </Col>
      </Row>

      {hasActiveFilters && (
        <Row style={{ marginTop: 12 }}>
          <Col span={24}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {filters.department && (
                <Tag closable onClose={() => handleChange("department", null)}>
                  Department: {filters.department}
                </Tag>
              )}
              {filters.location && (
                <Tag closable onClose={() => handleChange("location", null)}>
                  Location: {filters.location}
                </Tag>
              )}
              {filters.active !== null && (
                <Tag closable onClose={() => handleChange("active", null)}>
                  Status: {filters.active ? "Active" : "Inactive"}
                </Tag>
              )}
              {filters.search && (
                <Tag closable onClose={() => handleChange("search", "")}>
                  Search: {filters.search}
                </Tag>
              )}
            </div>
          </Col>
        </Row>
      )}
    </div>
  );
};

export default FiltersPanel;