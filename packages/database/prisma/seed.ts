import { prisma } from "../src/client";
import bcrypt from "bcryptjs";
async function main() {
  const passwordHash = await bcrypt.hash("codity123", 10);
  const user = await prisma.user.upsert({ where:{email:"demo@codity.dev"}, update:{}, create:{email:"demo@codity.dev", name:"CODITY Demo", passwordHash} });
  const project = await prisma.project.create({ data:{name:"Demo Project", description:"CODITY live demo", userId:user.id} });
  const retryPolicy = await prisma.retryPolicy.create({ data:{name:"Default Exponential", strategy:"EXPONENTIAL", maxAttempts:3, baseDelayMs:1000, maxDelayMs:30000} });
  await prisma.queue.createMany({ data:[
    {name:"email_queue", projectId:project.id, retryPolicyId:retryPolicy.id, priority:8, concurrencyLimit:5},
    {name:"data_pipeline", projectId:project.id, retryPolicyId:retryPolicy.id, priority:6, concurrencyLimit:10},
    {name:"test_queue", projectId:project.id, retryPolicyId:retryPolicy.id, priority:5, concurrencyLimit:20}
  ]});
  console.log("Seeded demo@codity.dev / codity123");
}
main().finally(()=>prisma.$disconnect());
