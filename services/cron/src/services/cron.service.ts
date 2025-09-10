import { Service } from "typedi";
import { CronJobRepository } from "../repositories/cron-job.repository";
import { CronLogRepository } from "../repositories/cron-log.repository";
import { SchedulerService } from "./scheduler.service";

@Service()
export class CronService {
  constructor(
    private readonly jobs: CronJobRepository,
    private readonly logs: CronLogRepository,
    private readonly scheduler: SchedulerService
  ) {}

  listJobs() {
    return this.jobs.list();
  }

  async createJob(input: { name: string; description?: string; schedule: string; task: string; enabled?: boolean; config?: any }) {
    const job = await this.jobs.createAndSave({ ...input, enabled: input.enabled ?? true, config: input.config });
    if (job.enabled) this.scheduler.start(job.id, job.schedule, job.task);
    return job;
  }

  async updateJob(id: string, input: Partial<{ name: string; description?: string; schedule: string; task: string; enabled: boolean; config?: any }>) {
    const job = await this.jobs.updateAndSave(id, input as any);
    this.scheduler.stop(id);
    if (job.enabled) this.scheduler.start(job.id, job.schedule, job.task);
    return job;
  }

  async deleteJob(id: string) {
    this.scheduler.stop(id);
    await this.jobs.delete(id);
  }

  listLogs(jobId: string) {
    return this.logs.listByJob(jobId);
  }

  async runNow(jobId: string) {
    await this.scheduler.runNow(jobId);
  }
}


