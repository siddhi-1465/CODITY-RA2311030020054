import dotenv from "dotenv";
import path from "path";
dotenv.config({ path:path.resolve(process.cwd(), "../../.env") });
dotenv.config();
export const env = {
  PORT:Number(process.env.PORT || 4000),
  JWT_SECRET:process.env.JWT_SECRET || "dev-secret",
  DASHBOARD_ORIGIN:process.env.DASHBOARD_ORIGIN || "http://localhost:5173",
  REDIS_URL:process.env.REDIS_URL || "redis://localhost:6379"
};
