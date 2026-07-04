import {prisma} from "../config/database";
export const listWorkers=()=>prisma.worker.findMany({include:{heartbeats:{take:1,orderBy:{createdAt:"desc"}}},orderBy:{lastHeartbeat:"desc"}});
export const getWorker=(id:string)=>prisma.worker.findUnique({where:{id},include:{executions:{take:20,orderBy:{startedAt:"desc"}}}});
