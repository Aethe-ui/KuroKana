import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient({ log: ['query', 'error', 'warn'] })

async function checkConnection() {
  console.log("Testing Prisma DB Connection...");
  try {
    // Attempt to count users to verify the connection
    const userCount = await prisma.user.count();
    console.log(`✅ Database connection successful! Found ${userCount} users.`);

    // Try creating a test user and lesson just to prove write access
    const testUser = await prisma.user.upsert({
      where: { email: 'test@kurokana.io' },
      update: {},
      create: {
        username: 'TestOperative',
        email: 'test@kurokana.io',
        passwordHash: 'fake_hash',
        level: 1,
        xp: 100
      }
    });
    console.log(`✅ Sucessfully wrote to database. Test user: ${testUser.username} (${testUser.email})`);

    const lessonCount = await prisma.lesson.count();
    console.log(`✅ Database tables are properly structured! Found ${lessonCount} lessons.`);

  } catch (error) {
    console.error("❌ Database connection failed:", error);
  } finally {
    await prisma.$disconnect();
  }
}

checkConnection();
