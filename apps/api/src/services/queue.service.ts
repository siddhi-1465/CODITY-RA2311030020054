import {prisma} from "../config/database";
export async function listQueues(userId:string){ return prisma.queue.findMany({where:{project:{userId}},include:{retryPolicy:true,_count:{select:{jobs:true}}},orderBy:{createdAt:"desc"}}); }
export async function createQueue(userId:string,data:any){ const p=await prisma.project.findFirst({where:{id:data.projectId,userId}}); if(!p) throw Object.assign(new Error("Project not found"),{status:404}); return prisma.queue.create({data}); }
export const setQueuePaused=(id:string,isPaused:boolean)=>prisma.queue.update({where:{id},data:{isPaused}});
