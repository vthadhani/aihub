import { PrismaClient, PostType } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");
  const password = await bcrypt.hash("password123", 10);

  const users = await Promise.all([
    prisma.user.upsert({ where: { email: "zara@aiforest.dev" }, update: {}, create: { email: "zara@aiforest.dev", name: "Zara Kim", username: "zara_k", password, bio: "Digital artist exploring AI-generated worlds.", badge: "Top Seller" } }),
    prisma.user.upsert({ where: { email: "miko@aiforest.dev" }, update: {}, create: { email: "miko@aiforest.dev", name: "Miko Dev", username: "dev_miko", password, bio: "Prompt engineer & AI toolmaker." } }),
    prisma.user.upsert({ where: { email: "priya@aiforest.dev" }, update: {}, create: { email: "priya@aiforest.dev", name: "Priya S", username: "priya_s", password, bio: "Building AI-powered apps for everyday problems." } }),
  ]);

  const posts = [
    { title: "Neon Samurai Series", description: "10 AI-generated neon samurai portraits using Midjourney v6.", type: PostType.ART, tags: ["midjourney", "art", "neon"], isFree: false, price: 12.00, featured: true, salesCount: 243, viewCount: 4200, rating: 4.8, ratingCount: 89, authorId: users[0].id },
    { title: "Cinematic Portrait Prompt Pack", description: "50 tested prompts for hyper-realistic cinematic portraits.", type: PostType.PROMPT, tags: ["dalle", "portrait", "cinematic"], isFree: false, price: 7.00, featured: true, salesCount: 512, viewCount: 8900, rating: 4.9, ratingCount: 201, authorId: users[1].id },
    { title: "Resume Analyzer App", description: "Paste any resume and get instant AI feedback.", type: PostType.APP, tags: ["claude", "resume", "career"], isFree: true, salesCount: 0, viewCount: 1200, rating: 4.5, ratingCount: 34, authorId: users[2].id },
    { title: "Auto Blog Workflow", description: "n8n workflow that writes and publishes blog posts automatically.", type: PostType.WORKFLOW, tags: ["n8n", "automation", "blogging"], isFree: false, price: 19.00, salesCount: 87, viewCount: 2100, rating: 4.7, ratingCount: 45, authorId: users[1].id },
    { title: "Dreamscape Landscapes", description: "Surreal AI landscapes with Stable Diffusion XL.", type: PostType.ART, tags: ["stable-diffusion", "landscape", "surreal"], isFree: false, price: 9.00, featured: true, salesCount: 156, viewCount: 3400, rating: 4.6, ratingCount: 67, authorId: users[0].id },
    { title: "Product Copy Writer", description: "Generate conversion-optimized product descriptions instantly.", type: PostType.PROMPT, tags: ["copywriting", "ecommerce", "chatgpt"], isFree: true, salesCount: 0, viewCount: 890, rating: 4.3, ratingCount: 22, authorId: users[2].id },
    { title: "Budget Tracker Agent", description: "AI agent that reads your bank CSV and categorizes spending.", type: PostType.APP, tags: ["finance", "agent", "budgeting"], isFree: false, price: 14.00, salesCount: 63, viewCount: 1500, rating: 4.8, ratingCount: 29, authorId: users[2].id },
    { title: "Lead Gen Automation", description: "Finds leads from LinkedIn and drafts outreach emails.", type: PostType.WORKFLOW, tags: ["lead-gen", "sales", "n8n"], isFree: false, price: 29.00, salesCount: 198, viewCount: 5600, rating: 4.9, ratingCount: 112, authorId: users[1].id },
  ];

  for (const post of posts) {
    await prisma.post.create({ data: post });
  }

  console.log("Seeding complete.");
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(async () => { await prisma.$disconnect(); });
