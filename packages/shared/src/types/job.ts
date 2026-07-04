import { JobStatus } from "../constants/job-status";
export interface JobDTO { id:string; name:string; type:string; status:JobStatus|string; priority:number; payload:unknown; queueId:string; workerId?:string|null; attempts:number; maxAttempts:number; scheduledAt?:string|null; createdAt:string; updatedAt:string; }
