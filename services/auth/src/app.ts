import express from "express";
import authRoutes from "./routes/auth.routes";

export const app = express();
app.use(express.json());
app.use("/", authRoutes);
app.get("/health", (_, res) => res.json({ status: "ok" }));


