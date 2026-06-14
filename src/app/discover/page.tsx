import { Navbar } from "@/components/layout/Navbar";
import { DiscoverFeed } from "./DiscoverFeed";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Suspense } from "react";

export const dynamic = "force-dynamic";

export default async function DiscoverPage({
  searchParams,
}: {
  searchParams: { type?: string; sort?: string; q?: string };
}) {
  const session = await getServerSession(authOptions);
  const type = searchParams.type?.toUpperCase();
  const sort = searchParams.sort || "trending";
  const q = searchParams.q;

  const validTypes = ["ART", "PROMPT", "APP", "WORKFLOW"];
  const typeFilter = type && validTypes.includes(type) ? type : undefined;

  const orderBy =
    sort === "new"
      ? { createdAt: "desc" as const }
      : sort === "top"
      ? { likes: { _count: "desc" as const } }
      : { viewCount: "desc" as const };

  const posts = await prisma.post.findMany({
    where: {
      published: true,
      ...(typeFilter && { type: typeFilter as any }),
      ...(q && {
        OR: [
          { title: { contains: q, mode: "insensitive" } },
          { description: { contains: q, mode: "insensitive" } },
          { tags: { has: q.toLowerCase() } },
        ],
      }),
    },
    orderBy,
    take: 48,
    include: {
      author: { select: { id: true, name: true, username: true, image: true } },
      _count: { select: { likes: true, comments: true, remixes: true } },
      ...(session && {
        likes: { where: { userId: session.user.id }, select: { userId: true } },
        bookmarks: { where: { userId: session.user.id }, select: { userId: true } },
      }),
    },
  });

  const stats = await prisma.$transaction([
    prisma.user.count(),
    prisma.post.count({ where: { published: true } }),
  ]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-8"><div className="h-96 animate-pulse bg-muted rounded-xl" /></div>}>
        <DiscoverFeed posts={posts as any} stats={{ users: stats[0], posts: stats[1] }} />
      </Suspense>
    </div>
  );
}
