// Permission types
export type PermissionAction = "VIEW" | "EDIT" | "AUDIT" | "PUBLISH";

export interface Permission {
  module: string;
  actions: PermissionAction[];
}

export interface Role {
  name: string;
  description: string;
  permissions?: Permission[];
}
