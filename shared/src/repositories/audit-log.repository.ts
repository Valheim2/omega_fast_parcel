import { Service } from "typedi";
import { Repository } from "typeorm";
import { AuditLog } from "../entities/AuditLog.entity";
import { DataSource } from "typeorm";
import { AuditAction } from "../enum";

@Service()
export class AuditLogRepository {
    private readonly repo: Repository<AuditLog>;

    constructor(dataSource: DataSource) {
        this.repo = dataSource.getRepository(AuditLog);
    }

    createAndSave(log: Partial<AuditLog>) {
        const entity = this.repo.create(log);
        return this.repo.save(entity);
    }

    findByUser(userId: string) {
        return this.repo.find({ where: { userId }, order: { timestamp: "DESC" } });
    }

    findByAction(action: AuditAction) {
        return this.repo.find({ where: { action }, order: { timestamp: "DESC" } });
    }
}


