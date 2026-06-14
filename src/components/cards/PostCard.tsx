"use client";

import Link from "next/link";
import { Heart, Star, ShoppingCart, Eye } from "lucide-react";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { cn, formatCount, formatPrice, POST_TYPE_CONFIG, getAvatarColor } from "@/lib/utils";
import { PostWithAuthor } from "@/types";

interface PostCardProps {
  post: PostWithAuthor;
}

export function PostCard({ post }: PostCardProps) {
  const { data: session } = useSession();
  const router = useRouter();
  const config = POST_TYPE_CONFIG[post.type];
  const [liked, setLiked] = useState(post.likes?.some((l) => l.userId === session?.user?.id) ?? false);
  const [likeCount, setLikeCount] = useState(post._count.likes);

  async function handleLike(e: React.MouseEvent) {
    e.preventDefault();
    if (!session) return router.push("/auth/login");
    setLiked((v) => !v);
    setLikeCount((c) => (liked ? c - 1 : c + 1));
    await fetch(`/api/posts/${post.id}/like`, { method: "POST" });
  }

  const avatarColor = getAvatarColor(post.author.name || "U");
  const stars = Math.round(post.rating * 2) / 2;

  return (
    <Link href={`/post/${post.id}`} className="group block">
      <div className="rounded-xl border bg-white hover:shadow-lg transition-all duration-200 overflow-hidden">
        <div className={cn(
          "relative h-48 flex items-center justify-center overflow-hidden",
          !post.imageUrl && post.type === "ART" && "bg-gradient-to-br from-purple-50 to-purple-100",
          !post.imageUrl && post.type === "PROMPT" && "bg-gradient-to-br from-emerald-50 to-emerald-100",
          !post.imageUrl && post.type === "APP" && "bg-gradient-to-br from-blue-50 to-blue-100",
          !post.imageUrl && post.type === "WORKFLOW" && "bg-gradient-to-br from-amber-50 to-amber-100",
        )}>
          {post.imageUrl ? (
            <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
          ) : (
            <span className="text-6xl">{config.emoji}</span>
          )}

          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />

          <button onClick={handleLike} className={cn(
            "absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center transition-all opacity-0 group-hover:opacity-100",
            liked ? "bg-rose-500 text-white" : "bg-white/90 text-gray-600 hover:bg-rose-500 hover:text-white"
          )}>
            <Heart className={cn("w-4 h-4", liked && "fill-current")} />
          </button>

          <span className={cn("absolute top-2 left-2 text-xs font-semibold px-2 py-0.5 rounded-full border", config.color)}>
            {config.label}
          </span>

          {post.featured && (
            <span className="absolute bottom-2 left-2 text-xs font-bold px-2 py-0.5 rounded-full bg-amber-400 text-amber-900">
              ⭐ Featured
            </span>
          )}
        </div>

        <div className="p-3">
          <h3 className="font-semibold text-sm leading-snug mb-1 line-clamp-2 group-hover:text-primary transition-colors text-gray-900">
            {post.title}
          </h3>

          <div className="flex items-center gap-1.5 mb-2">
            <div className={cn("w-4 h-4 rounded-full flex items-center justify-center text-white text-[8px] font-bold flex-shrink-0", avatarColor)}>
              {(post.author.name || "U")[0].toUpperCase()}
            </div>
            <span className="text-xs text-gray-500 truncate">{post.author.username || post.author.name}</span>
          </div>

          {post.ratingCount > 0 && (
            <div className="flex items-center gap-1 mb-2">
              <div className="flex">
                {[1,2,3,4,5].map((s) => (
                  <Star key={s} className={cn("w-3 h-3", s <= Math.round(post.rating) ? "text-amber-400 fill-amber-400" : "text-gray-200 fill-gray-200")} />
                ))}
              </div>
              <span className="text-xs text-gray-500">({formatCount(post.ratingCount)})</span>
            </div>
          )}

          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              {post.isFree ? (
                <span className="text-sm font-bold text-emerald-600">Free</span>
              ) : (
                <span className="text-sm font-bold text-gray-900">{formatPrice(post.price)}</span>
              )}
              {post.salesCount > 0 && (
                <span className="text-xs text-gray-400">{formatCount(post.salesCount)} sales</span>
              )}
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <span className="flex items-center gap-0.5">
                <Eye className="w-3 h-3" />{formatCount(post.viewCount)}
              </span>
              <span className="flex items-center gap-0.5">
                <Heart className="w-3 h-3" />{formatCount(likeCount)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
