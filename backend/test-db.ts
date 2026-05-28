import { PrismaClient } from '@prisma/client';

async function main() {
  const prisma = new PrismaClient();
  
  try {
    // Try to connect to the database
    await prisma.$connect();
    console.log('Database connection successful');
    
    // Try a simple query
    const userCount = await prisma.user.count();
    console.log(`User count: ${userCount}`);
    
  } catch (error) {
    console.error('Database connection failed:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();