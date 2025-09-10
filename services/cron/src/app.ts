import express from "express";
import cronRoutes from "./routes/cron.routes";

export const app = express();
app.use(express.json());
app.use("/", cronRoutes);
app.get("/health", (_, res) => res.json({ status: "ok" }));


