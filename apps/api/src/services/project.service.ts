import {prisma} from "../config/database";
export const listProjects=(userId:string)=>prisma.project.findMany({where:{userId},include:{_count:{select:{queues:true}}},orderBy:{createdAt:"desc"}});
export const createProject=(userId:string,data:any)=>prisma.project.create({data:{...data,userId}});
