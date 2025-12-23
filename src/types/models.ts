export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  position: string;
  department: string;
  location: string;
  salary: number;
  isActive: boolean;
  manager: string | null;
  skills: string[];
}

export interface FilterState {
  department: string | null;
  location: string | null;
  active: boolean | null;
  search: string;
}