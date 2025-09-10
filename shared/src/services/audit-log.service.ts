import { Service } from "typedi";
import { AuditLog } from "../entities/AuditLog.entity";
import { AuditAction } from "../enum";
import { AuditLogRepository } from "../repositories/audit-log.repository";

@Service()
export class AuditLogService {
    constructor(private readonly repo: AuditLogRepository) {}

    async log(action: AuditAction, userId?: string, details?: any): Promise<AuditLog> {
        return this.repo.createAndSave({ action, userId: userId ?? null as any, details });
    }

    getUserLogs(userId: string) {
        return this.repo.findByUser(userId);
    }

    getActionLogs(action: AuditAction) {
        return this.repo.findByAction(action);
    }
}


