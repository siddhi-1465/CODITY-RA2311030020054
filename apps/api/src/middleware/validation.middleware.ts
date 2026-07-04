import {ZodSchema} from "zod"; import {Request,Response,NextFunction} from "express";
export const validate=(schema:ZodSchema)=>(req:Request,res:Response,next:NextFunction)=>{ const r=schema.safeParse(req.body); if(!r.success)return res.status(400).json({error:{code:"VALIDATION_ERROR",message:"Invalid request",details:r.error.flatten()}}); req.body=r.data; next(); };
