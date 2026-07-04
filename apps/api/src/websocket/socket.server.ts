import {Server} from "socket.io"; import {Server as HTTPServer} from "http"; import {env} from "../config/env"; import {metrics} from "../services/metrics.service";
let io:Server;
export function initSocket(server:HTTPServer){ io=new Server(server,{cors:{origin:env.DASHBOARD_ORIGIN}}); io.on("connection",s=>console.log("Dashboard connected",s.id)); setInterval(async()=>{try{io.emit("metrics:update",await metrics())}catch{}},2000); return io; }
export const socket=()=>io;
