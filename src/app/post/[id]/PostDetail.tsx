"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Heart, Bookmark, GitFork, MessageCircle, Eye, Share2, ExternalLink, ArrowLeft,
} from "lucide-react";
import { cn, formatCount, timeAgo, POST_TYPE_CONFIG, getAvatarColor } from "@/lib/utils";

export function PostDetail({ post, session }: { post: any; session: any }) {
  const router = useRouter();
  const config = POST_TYPE_CONFIG[post.type as keyof typeof POST_TYPE_CONFIG];
  const [liked, setLiked] = useState(post.likes?.length > 0);
  const [likeCount, setLikeCount] = useState(post._count.likes);
  const [bookmarked, setBookmarked] = useState(post.bookmarks?.length > 0);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState(post.comments || []);
  const [submitting, setSubmitting] = useState(false);

  const authorColor = getAvatarColor(post.author.name || "U");

  async function handleLike() {
    if (!session) return router.push("/auth/login");
    setLiked((v: boolean) => !v);
    setLikeCount((c: number) => (liked ? c - 1 : c + 1));
    await fetch(`/api/posts/${post.id}/like`, { method: "POST" });
  }

  async function handleBookmark() {
    if (!session) return router.push("/auth/login");
    setBookmarked((v: boolean) => !v);
    await fetch(`/api/posts/${post.id}/bookmark`, { method: "POST" });
  }

  async function handleComment(e: React.FormEvent) {
    e.preventDefault();
    if (!session || !comment.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch(`/api/posts/${post.id}/comment`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: comment }),
      });
      const data = await res.json();
      setComments([data, ...comments]);
      setComment("");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleShare() {
    await navigator.clipboard.writeText(window.location.href);
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div
            className={cn(
              "rounded-xl overflow-hidden flex items-center justify-center min-h-64",
              post.type === "ART" && "bg-purple-50",
              post.type === "PROMPT" && "bg-emerald-50",
              post.type === "APP" && "bg-blue-50",
              post.type === "WORKFLOW" && "bg-amber-50"
            )}
          >
            {post.imageUrl ? (
              <img src={post.imageUrl} alt={post.title} className="w-full object-contain max-h-[500px]" />
            ) : (
              <span className="text-8xl py-12">{config.emoji}</span>
            )}
          </div>

          {post.content && (
            <div className="rounded-xl border bg-muted/30 p-4">
              <h3 className="text-sm font-medium mb-2 text-muted-foreground">Content</h3>
              <pre className="text-sm whitespace-pre-wrap font-mono leading-relaxed">{post.content}</pre>
            </div>
          )}

          <div className="space-y-4">
            <h2 className="font-medium text-lg flex items-center gap-2">
              <MessageCircle className="w-4 h-4" />
              Comments ({comments.length})
            </h2>
            {session && (
              <form onSubmit={handleComment} className="space-y-2">
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your thoughts..."
                  rows={3}
                  className="w-full px-3 py-2 text-sm rounded-lg border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                />
                <button
                  type="submit"
                  disabled={submitting || !comment.trim()}
                  className="px-4 py-1.5 text-sm bg-primary text-primary-foreground rounded-lg disabled:opacity-50 hover:bg-primary/90 transition-colors"
                >
                  {submitting ? "Posting..." : "Post comment"}
                </button>
              </form>
            )}
            {comments.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">No comments yet. Be first!</p>
            ) : (
              <div className="space-y-4">
                {comments.map((c: any) => (
                  <div key={c.id} className="flex gap-3">
                    <div
                      className={cn(
                        "w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-white text-[10px] font-medium",
                        getAvatarColor(c.user.name || "U")
                      )}
                    >
                      {(c.user.name || "U")[0].toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-sm font-medium">{c.user.name || c.user.username}</span>
                        <span className="text-xs text-muted-foreground">{timeAgo(c.createdAt)}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{c.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-5">
          <div>
            <span className={cn("text-xs font-medium px-2 py-1 rounded-full", config.color)}>
              {config.label}
            </span>
            <h1 className="text-2xl font-semibold mt-3 mb-2">{post.title}</h1>
            {post.description && (
              <p className="text-muted-foreground text-sm leading-relaxed">{post.description}</p>
            )}
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleLike}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-2 rounded-lg border text-sm transition-all",
                liked
                  ? "bg-rose-50 border-rose-200 text-rose-600"
                  : "hover:border-primary/30 text-muted-foreground hover:text-foreground"
              )}
            >
              <Heart className={cn("w-4 h-4", liked && "fill-current")} />
              {formatCount(likeCount)}
            </button>
            <button
              onClick={handleBookmark}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-2 rounded-lg border text-sm transition-all",
                bookmarked
                  ? "bg-primary/10 border-primary/30 text-primary"
                  : "hover:border-primary/30 text-muted-foreground hover:text-foreground"
              )}
            >
              <Bookmark className={cn("w-4 h-4", bookmarked && "fill-current")} />
              Save
            </button>
            <button
              onClick={handleShare}
              className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg border text-sm text-muted-foreground hover:text-foreground transition-all"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg border">
            <Link href={`/creators/${post.author.username || post.author.id}`}>
              <div
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center text-white font-medium",
                  authorColor
                )}
              >
                {(post.author.name || "U")[0].toUpperCase()}
              </div>
            </Link>
            <div className="flex-1 min-w-0">
              <Link
                href={`/creators/${post.author.username || post.author.id}`}
                className="font-medium text-sm hover:text-primary transition-colors"
              >
                {post.author.name || post.author.username}
              </Link>
              {post.author.bio && (
                <p className="text-xs text-muted-foreground truncate">{post.author.bio}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-2 rounded-lg bg-muted/50">
              <div className="text-base font-medium">{formatCount(likeCount)}</div>
              <div className="text-xs text-muted-foreground">Likes</div>
            </div>
            <div className="p-2 rounded-lg bg-muted/50">
              <div className="text-base font-medium">{formatCount(post._count.comments)}</div>
              <div className="text-xs text-muted-foreground">Comments</div>
            </div>
            <div className="p-2 rounded-lg bg-muted/50">
              <div className="text-base font-medium">{formatCount(post.viewCount)}</div>
              <div className="text-xs text-muted-foreground">Views</div>
            </div>
          </div>

          {post.tags.length > 0 && (
            <div>
              <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Tags</h3>
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((tag: string) => (
                  <Link
                    key={tag}
                    href={`/discover?q=${tag}`}
                    className="text-xs px-2 py-1 bg-muted rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {post.remixedFrom && (
            <div className="p-3 rounded-lg border bg-muted/30">
              <p className="text-xs text-muted-foreground mb-1">Remixed from</p>
              <Link
                href={`/post/${post.remixedFrom.id}`}
                className="text-sm font-medium hover:text-primary flex items-center gap-1 transition-colors"
              >
                {post.remixedFrom.title}
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          )}

          <Link
            href={`/upload?remixFrom=${post.id}`}
            className="flex items-center justify-center gap-2 w-full py-2 rounded-lg border text-sm text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all"
          >
            <GitFork className="w-4 h-4" />
            Remix this
          </Link>
        </div>
      </div>
    </div>
  );
}
