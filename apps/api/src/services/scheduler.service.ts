import {prisma} from "../config/database";
export async function releaseScheduledJobs(){ return prisma.job.updateMany({where:{status:{in:["SCHEDULED","RETRYING"]},scheduledAt:{lte:new Date()}},data:{status:"QUEUED"}}); }
