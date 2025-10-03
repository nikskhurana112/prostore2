import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting to seed the database...");

  // Clear existing data (optional - be careful in production!)
  await prisma.post.deleteMany();
  await prisma.profile.deleteMany();
  await prisma.user.deleteMany();
  await prisma.category.deleteMany();

  // Create Categories first
  const techCategory = await prisma.category.create({
    data: {
      name: "Technology",
    },
  });

  const lifestyleCategory = await prisma.category.create({
    data: {
      name: "Lifestyle",
    },
  });

  const programmingCategory = await prisma.category.create({
    data: {
      name: "Programming",
    },
  });

  console.log("✅ Created categories");

  // Create Users
  const alice = await prisma.user.create({
    data: {
      email: "alice@example.com",
      name: "Alice Johnson",
      role: "USER",
    },
  });

  const bob = await prisma.user.create({
    data: {
      email: "bob@example.com",
      name: "Bob Smith",
      role: "ADMIN",
    },
  });

  const charlie = await prisma.user.create({
    data: {
      email: "charlie@example.com",
      name: "Charlie Brown",
      role: "USER",
    },
  });

  console.log("✅ Created users");

  // Create Profiles for users
  await prisma.profile.create({
    data: {
      bio: "Full-stack developer passionate about React and Node.js",
      userId: alice.id,
    },
  });

  await prisma.profile.create({
    data: {
      bio: "System administrator and tech enthusiast",
      userId: bob.id,
    },
  });

  await prisma.profile.create({
    data: {
      bio: "Content creator and lifestyle blogger",
      userId: charlie.id,
    },
  });

  console.log("✅ Created profiles");

  // Create Posts
  const post1 = await prisma.post.create({
    data: {
      title: "Getting Started with Next.js",
      published: true,
      content: "This is a published post",
      authorId: alice.id,
      categories: {
        connect: [{ id: techCategory.id }, { id: programmingCategory.id }],
      },
    },
  });

  const post2 = await prisma.post.create({
    data: {
      title: "Database Design Best Practices",
      published: true,
      content: "This is a published post",
      authorId: bob.id,
      categories: {
        connect: [{ id: techCategory.id }],
      },
    },
  });

  const post3 = await prisma.post.create({
    data: {
      title: "Work-Life Balance Tips",
      published: false, // Draft
      content: "This is a draft post",
      authorId: charlie.id,
      categories: {
        connect: [{ id: lifestyleCategory.id }],
      },
    },
  });

  const post4 = await prisma.post.create({
    data: {
      title: "Advanced TypeScript Patterns",
      published: true,
      content: "This is a published post",
      authorId: alice.id,
      categories: {
        connect: [{ id: programmingCategory.id }, { id: techCategory.id }],
      },
    },
  });

  console.log("✅ Created posts with categories");

  // Display summary
  const userCount = await prisma.user.count();
  const postCount = await prisma.post.count();
  const categoryCount = await prisma.category.count();

  console.log(`\n🎉 Seeding completed successfully!`);
  console.log(`📊 Summary:`);
  console.log(`   - Users: ${userCount}`);
  console.log(`   - Posts: ${postCount}`);
  console.log(`   - Categories: ${categoryCount}`);
}

main()
  .catch((e) => {
    console.error("❌ Error during seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
