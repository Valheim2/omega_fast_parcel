import dotenv from "dotenv";
dotenv.config();

export const env = {
  port: parseInt(process.env.CRON_PORT || process.env.PORT || "3002", 10),
  databaseUrl: process.env.DATABASE_URL as string,
  jwtSecret: process.env.JWT_SECRET || "changeme",
  nodeEnv: process.env.NODE_ENV || "development"
};


