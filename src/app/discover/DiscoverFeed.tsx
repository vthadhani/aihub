"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { PostCard } from "@/components/cards/PostCard";
import { PostWithAuthor } from "@/types";
import { Palette, MessageSquare, Cpu, GitBranch, TrendingUp, Clock, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const TYPES = [
  { value: "", label: "All", icon: null },
  { value: "art", label: "AI Art", icon: Palette },
  { value: "prompt", label: "Prompts", icon: MessageSquare },
  { value: "app", label: "Apps", icon: Cpu },
  { value: "workflow", label: "Workflows", icon: GitBranch },
];

const SORTS = [
  { value: "trending", label: "Trending", icon: TrendingUp },
  { value: "new", label: "New", icon: Clock },
  { value: "top", label: "Top", icon: Star },
];

interface Props {
  posts: PostWithAuthor[];
  stats: { users: number; posts: number };
}

export function DiscoverFeed({ posts, stats }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeType = searchParams.get("type") || "";
  const activeSort = searchParams.get("sort") || "trending";

  function navigate(type: string, sort: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (type) params.set("type", type);
    else params.delete("type");
    params.set("sort", sort);
    router.push(`/discover?${params.toString()}`);
  }

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight mb-1">Discover</h1>
        <p className="text-muted-foreground">
          {stats.posts.toLocaleString()} creations from {stats.users.toLocaleString()} creators
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-1">
          {TYPES.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              onClick={() => navigate(value, activeSort)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm whitespace-nowrap border transition-all",
                activeType === value
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
              )}
            >
              {Icon && <Icon className="w-3.5 h-3.5" />}
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 bg-muted rounded-lg p-1 self-start sm:self-auto">
          {SORTS.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              onClick={() => navigate(activeType, value)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm transition-all",
                activeSort === value
                  ? "bg-background shadow-sm font-medium text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-24 text-muted-foreground">
          <p className="text-lg">No creations found</p>
          <p className="text-sm mt-1">Be the first to share something here</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </main>
  );
}
