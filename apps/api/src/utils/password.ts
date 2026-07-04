import bcrypt from "bcryptjs";
export const hashPassword=(v:string)=>bcrypt.hash(v,10);
export const comparePassword=(v:string,h:string)=>bcrypt.compare(v,h);
