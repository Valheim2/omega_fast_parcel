import "reflect-metadata";
import { DataSource } from "typeorm";
import { User, Role, Permission, RolePermission, UserRole, AuditLog, UserPermission } from "@micro/shared";
import { env } from "../../config/env";
import { CronJob } from "../../entities/CronJob.entity";
import { CronLog } from "../../entities/CronLog.entity";

export const AppDataSource = new DataSource({
    type: "mysql",
    url: env.databaseUrl,
    entities: [User, Role, Permission, RolePermission, UserRole, AuditLog, CronJob, CronLog, UserPermission],
    synchronize: true,
    logging: false
});


