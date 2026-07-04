import {prisma} from "../config/database"; export const listRetries=(jobId:string)=>prisma.jobRetry.findMany({where:{jobId},orderBy:{attempt:"asc"}});
