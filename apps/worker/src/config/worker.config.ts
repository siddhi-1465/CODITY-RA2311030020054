import dotenv from "dotenv"; import path from "path"; dotenv.config({path:path.resolve(process.cwd(),"../../.env")}); dotenv.config();
export const config={concurrency:Number(process.env.WORKER_CONCURRENCY||5),pollMs:Number(process.env.WORKER_POLL_MS||1000),heartbeatMs:Number(process.env.HEARTBEAT_MS||5000),lockMs:30000};
