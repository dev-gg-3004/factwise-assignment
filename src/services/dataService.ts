import sampleData from "../data/sample.json";
import { Employee } from "../types/models";

export const getEmployees = async (): Promise<Employee[]> => {
  // Simulate API call delay
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(sampleData.employees as Employee[]);
    }, 300);
  });
};

export const getUniqueDepartments = (employees: Employee[]): string[] => {
  const departments = new Set(employees.map(emp => emp.department));
  return Array.from(departments);
};

export const getUniqueLocations = (employees: Employee[]): string[] => {
  const locations = new Set(employees.map(emp => emp.location));
  return Array.from(locations);
};

export const getEmployeeById = (id: number): Employee | undefined => {
  return (sampleData.employees as Employee[]).find(emp => emp.id === id);
};