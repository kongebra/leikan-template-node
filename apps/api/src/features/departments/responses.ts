import type { Department } from "@leikan/domain";

export interface DepartmentResponse {
  id: string;
  name: string;
}

export const toDepartmentResponse = (department: Department): DepartmentResponse => ({
  id: department.id,
  name: department.name,
});
