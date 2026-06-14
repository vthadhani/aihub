"use client";

import Link from "next/link";
import { Heart, MessageCircle, GitFork, Bookmark } from "lucide-react";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { cn, formatCount, timeAgo, POST_TYPE_CONFIG, getAvatarColor } from "@/lib/utils";
import { PostWithAuthor } from "@/types";

interface PostCardProps {
  post: PostWithAuthor;
}

export function PostCard({ post }: PostCardProps) {
  const { data: session } = useSession();
  const router = useRouter();
  const config = POST_TYPE_CONFIG[post.type];

  const [liked, setLiked] = useState(
    post.likes?.some((l) => l.userId === session?.user?.id) ?? false
  );
  const [likeCount, setLikeCount] = useState(post._count.likes);
  const [bookmarked, setBookmarked] = useState(
    post.bookmarks?.some((b) => b.userId === session?.user?.id) ?? false
  );
  const [loading, setLoading] = useState(false);

  async function handleLike(e: React.MouseEvent) {
    e.preventDefault();
    if (!session) return router.push("/auth/login");
    if (loading) return;
    setLoading(true);
    setLiked((v) => !v);
    setLikeCount((c) => (liked ? c - 1 : c + 1));
    try {
      await fetch(`/api/posts/${post.id}/like`, { method: "POST" });
    } catch {
      setLiked((v) => !v);
      setLikeCount((c) => (liked ? c + 1 : c - 1));
    } finally {
      setLoading(false);
    }
  }

  async function handleBookmark(e: React.MouseEvent) {
    e.preventDefault();
    if (!session) return router.push("/auth/login");
    setBookmarked((v) => !v);
    try {
      await fetch(`/api/posts/${post.id}/bookmark`, { method: "POST" });
    } catch {
      setBookmarked((v) => !v);
    }
  }

  const avatarColor = getAvatarColor(post.author.name || post.author.username || "U");

  return (
    <Link href={`/post/${post.id}`} className="group block">
      <div className="rounded-xl border bg-card hover:border-primary/30 transition-all duration-200 overflow-hidden">
        <div
          className={cn(
            "h-44 flex items-center justify-center relative",
            post.type === "ART" && "bg-purple-50",
            post.type === "PROMPT" && "bg-emerald-50",
            post.type === "APP" && "bg-blue-50",
            post.type === "WORKFLOW" && "bg-amber-50"
          )}
        >
          {post.imageUrl ? (
            <img
              src={post.imageUrl}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-5xl">{config.emoji}</span>
          )}
          <span
            className={cn(
              "absolute top-2 left-2 text-xs font-medium px-2 py-0.5 rounded-full",
              config.color
            )}
          >
            {config.label}
          </span>
        </div>

        <div className="p-3">
          <h3 className="font-medium text-sm leading-snug mb-2 line-clamp-1 group-hover:text-primary transition-colors">
            {post.title}
          </h3>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              {post.author.image ? (
                <img
                  src={post.author.image}
                  alt={post.author.name || ""}
                  className="w-5 h-5 rounded-full object-cover"
                />
              ) : (
                <div
                  className={cn(
                    "w-5 h-5 rounded-full flex items-center justify-center text-white text-[9px] font-medium",
                    avatarColor
                  )}
                >
                  {(post.author.name || post.author.username || "U")[0].toUpperCase()}
                </div>
              )}
              <span className="text-xs text-muted-foreground truncate max-w-[80px]">
                {post.author.username || post.author.name}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleBookmark}
                className={cn(
                  "text-muted-foreground hover:text-primary transition-colors",
                  bookmarked && "text-primary"
                )}
              >
                <Bookmark className={cn("w-3.5 h-3.5", bookmarked && "fill-current")} />
              </button>
              <button
                onClick={handleLike}
                className={cn(
                  "flex items-center gap-1 text-xs text-muted-foreground hover:text-rose-500 transition-colors",
                  liked && "text-rose-500"
                )}
              >
                <Heart className={cn("w-3.5 h-3.5", liked && "fill-current")} />
                <span>{formatCount(likeCount)}</span>
              </button>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <MessageCircle className="w-3.5 h-3.5" />
                {formatCount(post._count.comments)}
              </span>
            </div>
          </div>

          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {post.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] px-1.5 py-0.5 bg-muted rounded text-muted-foreground"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
