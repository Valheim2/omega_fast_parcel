import { Service } from "typedi";
import cron from "node-cron";
import { CronJobRepository } from "../repositories/cron-job.repository";
import { CronLogRepository } from "../repositories/cron-log.repository";

type TaskHandler = (jobId: string) => Promise<string | void>;

@Service()
export class 
SchedulerService {
  private tasks = new Map<string, cron.ScheduledTask>();
  private handlers = new Map<string, TaskHandler>();

  constructor(private jobs: CronJobRepository, private logs: CronLogRepository) {}

  registerHandler(taskName: string, handler: TaskHandler) {
    this.handlers.set(taskName, handler);
  }

  async loadAndStartAll() {
    const all = await this.jobs.list();
    for (const job of all) {
      if (job.enabled) this.start(job.id, job.schedule, job.task);
    }
  }

  start(jobId: string, cronExpr: string, taskName: string) {
    this.stop(jobId);
    const handler = this.handlers.get(taskName);
    const task = cron.schedule(cronExpr, async () => {
      try {
        const output = handler ? await handler(jobId) : undefined;
        await this.logs.createAndSave({ jobId, runAt: new Date(), status: "SUCCESS", output: output as any });
      } catch (e: any) {
        await this.logs.createAndSave({ jobId, runAt: new Date(), status: "FAILURE", output: e?.message });
      }
    });
    this.tasks.set(jobId, task);
    task.start();
  }

  stop(jobId: string) {
    const t = this.tasks.get(jobId);
    if (t) {
      t.stop();
      this.tasks.delete(jobId);
    }
  }

  async runNow(jobId: string) {
    const job = await this.jobs.findById(jobId);
    if (!job) return;
    const handler = this.handlers.get(job.task);
    try {
      const output = handler ? await handler(jobId) : undefined;
      await this.logs.createAndSave({ jobId, runAt: new Date(), status: "SUCCESS", output: output as any });
    } catch (e: any) {
      await this.logs.createAndSave({ jobId, runAt: new Date(), status: "FAILURE", output: e?.message });
    }
  }
}


