import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.create({
    data: {
      email: 'test@example.com',
      name: 'Robby',
    },
  });

  console.log('User created:', user);
}

main()
  .catch((e: unknown) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
