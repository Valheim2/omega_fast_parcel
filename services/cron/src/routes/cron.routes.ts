import { Router } from "express";
import * as ctrl from "../controllers/cron.controller";
import { authorize, validate } from "@micro/shared";
import { CreateCronDto, UpdateCronDto } from "../dtos/cron.dto";

const router = Router();

router.get("/jobs", authorize("cron", "read"), ctrl.list);
router.post("/jobs",  validate({ body: CreateCronDto }), ctrl.create);
router.put("/jobs/:id", authorize("cron", "update"), validate({ body: UpdateCronDto }), ctrl.update);
router.delete("/jobs/:id", authorize("cron", "delete"), ctrl.remove);
router.get("/jobs/:id/logs", authorize("cron", "read"), ctrl.logs);
router.post("/jobs/:id/run", authorize("cron", "run"), ctrl.runNow);

export default router;


