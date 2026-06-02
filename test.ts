import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const districts = await prisma.district.findMany();
  console.log(districts);
}

main()
  .finally(async () => {
    await prisma.$disconnect();
  });