import { Service } from "typedi";
import { DataSource, Repository } from "typeorm";
import { CronJob } from "../entities/CronJob.entity";

@Service()
export class CronJobRepository {
  private readonly repo: Repository<CronJob>;

  constructor(dataSource: DataSource) {
    this.repo = dataSource.getRepository(CronJob);
  }

  list() {
    return this.repo.find({ order: { createdAt: "DESC" } });
  }

  findById(id: string) {
    return this.repo.findOne({ where: { id } });
  }

  createAndSave(input: Partial<CronJob>) {
    const entity = this.repo.create(input);
    return this.repo.save(entity);
  }

  updateAndSave(id: string, input: Partial<CronJob>) {
    return this.repo.save({ ...(input as any), id });
  }

  delete(id: string) {
    return this.repo.delete({ id } as any);
  }
}


