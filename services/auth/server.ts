import "reflect-metadata";
import { app } from "./src/app";
import { AppDataSource } from "./src/infrastructure/db/data-source";
import { env } from "./src/config/env";
import { setJwtSecret, setPdfApiKey, setPdfApiUrl } from "@micro/shared";
import { Container } from "typedi";
import { DataSource } from "typeorm";

(async () => {
  await AppDataSource.initialize();
  // Register the initialized DataSource for shared repositories
  Container.set(DataSource, AppDataSource);
  // Provide JWT secret to shared authorize middleware
  setJwtSecret(env.jwtSecret);
  setPdfApiKey(env.pdfApiKey);
  setPdfApiUrl(env.pdfApiUrl);
  app.listen(env.port, () => {
    console.log(`[auth] listening on :${env.port}`);
  });
})();


