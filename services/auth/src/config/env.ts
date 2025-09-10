import dotenv from "dotenv";
dotenv.config();

export const env = {
  port: parseInt(process.env.PORT || "3001", 10),
  databaseUrl: process.env.DATABASE_URL as string,
  jwtSecret: process.env.JWT_SECRET || "changeme",
  nodeEnv: process.env.NODE_ENV || "development",
  pdfApiKey: process.env.PDF_API_KEY || "changeme",
  pdfApiUrl: process.env.PDF_API_URL || "changeme"
};


