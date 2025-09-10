import { Request, Response } from "express";
import { Container } from "typedi";
import { CronService } from "../services/cron.service";
import { ApiResponse, HttpStatus } from "@micro/shared";

export const list = async (req: Request, res: Response) => {
  const service = Container.get(CronService);
  const jobs = await service.listJobs();
  return res.json(ApiResponse.ok(jobs, "api.cron.list"));
};

export const create = async (req: Request, res: Response) => {
  const service = Container.get(CronService);
  const job = await service.createJob(req.body);
  return res.status(HttpStatus.CREATED).json(ApiResponse.created(job, "api.cron.created"));
};

export const update = async (req: Request, res: Response) => {
  const service = Container.get(CronService);
  const job = await service.updateJob(req.params.id, req.body);
  return res.json(ApiResponse.ok(job, "api.cron.updated"));
};

export const remove = async (req: Request, res: Response) => {
  const service = Container.get(CronService);
  await service.deleteJob(req.params.id);
  return res.status(HttpStatus.NO_CONTENT).json();
};

export const logs = async (req: Request, res: Response) => {
  const service = Container.get(CronService);
  const data = await service.listLogs(req.params.id);
  return res.json(ApiResponse.ok(data, "api.cron.logs"));
};

export const runNow = async (req: Request, res: Response) => {
  const service = Container.get(CronService);
  await service.runNow(req.params.id);
  return res.json(ApiResponse.ok({}, "api.cron.run_now"));
};


