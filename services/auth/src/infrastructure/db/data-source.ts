import "reflect-metadata";
import { DataSource } from "typeorm";
import { env } from "../../config/env";
import { User, Role, Permission, RolePermission, UserRole, AuditLog, UserPermission } from "@micro/shared";

export const AppDataSource = new DataSource({
  type: "mysql",
  url: env.databaseUrl,
  entities: [User, Role, Permission, RolePermission, UserRole, AuditLog, UserPermission],
  synchronize: true,
  logging: false
});


