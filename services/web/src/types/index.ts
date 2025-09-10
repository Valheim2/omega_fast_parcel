import { PermissionAction, PermissionResource } from "@/enum";
import { LucideIcon } from "lucide-react";

export interface SearchParams {
  [key: string]: string | string[] | undefined
}

export interface Option {
  label: string
  value: string
  icon?: React.ComponentType<{ className?: string }>
  withCount?: boolean
}

export interface DataTableFilterField<TData> {
  label: string
  value: keyof TData | string
  placeholder?: string
  options?: Option[]
}

export interface DataTableFilterOption<TData> {
  id: string
  label: string
  value: keyof TData
  options: Option[]
  filterValues?: string[]
  filterOperator?: string
  isMulti?: boolean
}

export type ClauseOperator = 'ilike' | 'notIlike' | 'notEq' | 'eq' | 'startsWith' | 'endsWith';

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  avatar: string;
  isActive: boolean;
  userRoles: UserRole[];
  created_at: Date
}

export interface UserRole {
  id: number;
  role: Role;
}

export interface Role {
  id: number;
  name: string;
  isActive: boolean;
  rolePermissions: RolePermission[];
}

export interface RolePermission {
  id: number;
  permission: Permission;
}

export interface Permission {
  id: number;
  name: string;
  resource: PermissionResource | string;
  action: PermissionAction;
  isActive: boolean;
}

export interface MenuItem {
  id?: number;
  title: string;
  url: string;
  icon?: LucideIcon;
  isActive?: boolean;
  items?: MenuItem[];
}