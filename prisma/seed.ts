import { PrismaClient, PostType } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  const password = await bcrypt.hash("password123", 10);

  const users = await Promise.all([
    prisma.user.upsert({
      where: { email: "zara@aihub.dev" },
      update: {},
      create: {
        email: "zara@aihub.dev",
        name: "Zara Kim",
        username: "zara_k",
        password,
        bio: "Digital artist exploring AI-generated worlds.",
        image: null,
      },
    }),
    prisma.user.upsert({
      where: { email: "miko@aihub.dev" },
      update: {},
      create: {
        email: "miko@aihub.dev",
        name: "Miko Dev",
        username: "dev_miko",
        password,
        bio: "Prompt engineer & AI toolmaker.",
        image: null,
      },
    }),
    prisma.user.upsert({
      where: { email: "priya@aihub.dev" },
      update: {},
      create: {
        email: "priya@aihub.dev",
        name: "Priya S",
        username: "priya_s",
        password,
        bio: "Building AI-powered apps for everyday problems.",
        image: null,
      },
    }),
  ]);

  const posts = [
    {
      title: "Neon Samurai Series",
      description:
        "A collection of 10 AI-generated neon samurai portraits using Midjourney v6.",
      type: PostType.ART,
      tags: ["midjourney", "art", "neon", "samurai"],
      authorId: users[0].id,
    },
    {
      title: "Cinematic Portrait Prompt Pack",
      description:
        "50 tested prompts for generating hyper-realistic cinematic portraits with DALL-E 3.",
      type: PostType.PROMPT,
      tags: ["dalle", "portrait", "cinematic", "prompts"],
      authorId: users[1].id,
    },
    {
      title: "Resume Analyzer App",
      description:
        "Paste any resume and get instant AI feedback on structure, keywords, and ATS compatibility.",
      type: PostType.APP,
      tags: ["claude", "resume", "career", "tool"],
      authorId: users[2].id,
    },
    {
      title: "Auto Blog Workflow",
      description:
        "n8n workflow that takes a topic, researches it, writes a full blog post, and publishes to WordPress.",
      type: PostType.WORKFLOW,
      tags: ["n8n", "automation", "blogging", "workflow"],
      authorId: users[1].id,
    },
    {
      title: "Dreamscape Landscapes",
      description:
        "Surreal AI landscapes blending architecture and nature, generated with Stable Diffusion XL.",
      type: PostType.ART,
      tags: ["stable-diffusion", "landscape", "surreal"],
      authorId: users[0].id,
    },
    {
      title: "Product Copy Writer Prompt",
      description:
        "A single powerful prompt that generates conversion-optimized product descriptions for any item.",
      type: PostType.PROMPT,
      tags: ["copywriting", "ecommerce", "chatgpt"],
      authorId: users[2].id,
    },
    {
      title: "Budget Tracker Agent",
      description:
        "An AI agent that reads your bank statement CSV and categorizes spending with advice.",
      type: PostType.APP,
      tags: ["finance", "agent", "claude", "budgeting"],
      authorId: users[2].id,
    },
    {
      title: "Lead Gen Automation",
      description:
        "Finds leads from LinkedIn, enriches with AI, drafts personalized outreach emails automatically.",
      type: PostType.WORKFLOW,
      tags: ["lead-gen", "automation", "sales", "n8n"],
      authorId: users[1].id,
    },
  ];

  for (const post of posts) {
    await prisma.post.create({ data: post });
  }

  console.log("Seeding complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
