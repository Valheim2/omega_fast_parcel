import "reflect-metadata";
import { app } from "./src/app";
import { AppDataSource } from "./src/infrastructure/db/data-source";
import { env } from "./src/config/env";
import { Container } from "typedi";
import { DataSource } from "typeorm";
import { setJwtSecret } from "@micro/shared";
import { SchedulerService } from "./src/services/scheduler.service";
import { CronJobRepository } from "./src/repositories/cron-job.repository";

(async () => {
  await AppDataSource.initialize();
  Container.set(DataSource, AppDataSource);
  setJwtSecret(env.jwtSecret);
  const scheduler = Container.get(SchedulerService);
  const jobsRepo = Container.get(CronJobRepository);
  scheduler.registerHandler("http", async (jobId) => {
    const job = await jobsRepo.findById(jobId);
    const { url, method = "GET", headers, body } = (job as any)?.config || {};
    if (!url) return "no url";
    const res = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined
    } as any);
    const text = await res.text();
    return `status=${res.status} ${text.slice(0, 500)}`;
  });
  await scheduler.loadAndStartAll();
  app.listen(env.port, () => {
    console.log(`[cron] listening on :${env.port}`);
  });
})();


