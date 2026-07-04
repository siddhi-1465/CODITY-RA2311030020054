import { Request,Response,NextFunction } from "express"; import { verifyToken } from "../utils/jwt";
export interface AuthRequest extends Request { user?:{id:string;email:string} }
export function auth(req:AuthRequest,res:Response,next:NextFunction){ try{ const token=req.headers.authorization?.replace("Bearer ",""); if(!token) return res.status(401).json({error:{code:"UNAUTHORIZED",message:"Authentication required"}}); req.user=verifyToken(token); next(); }catch{return res.status(401).json({error:{code:"INVALID_TOKEN",message:"Invalid or expired token"}})} }
