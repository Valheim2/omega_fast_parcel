import { Service } from "typedi";
import { DataSource, Repository } from "typeorm";
import { CronLog } from "../entities/CronLog.entity";

@Service()
export class CronLogRepository {
  private readonly repo: Repository<CronLog>;

  constructor(dataSource: DataSource) {
    this.repo = dataSource.getRepository(CronLog);
  }

  createAndSave(input: Partial<CronLog>) {
    const entity = this.repo.create(input);
    return this.repo.save(entity);
  }

  listByJob(jobId: string) {
    return this.repo.find({ where: { jobId }, order: { runAt: "DESC" } });
  }
}


