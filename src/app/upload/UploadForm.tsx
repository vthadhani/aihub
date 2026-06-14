"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { POST_TYPE_CONFIG } from "@/lib/utils";
import { Upload, X } from "lucide-react";

const TYPES = ["ART", "PROMPT", "APP", "WORKFLOW"] as const;

export function UploadForm({ remixFromId }: { remixFromId?: string }) {
  const router = useRouter();
  const [type, setType] = useState<string>("ART");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function addTag(e: React.KeyboardEvent) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const tag = tagInput.trim().toLowerCase().replace(/[^a-z0-9-]/g, "");
      if (tag && !tags.includes(tag) && tags.length < 10) {
        setTags([...tags, tag]);
      }
      setTagInput("");
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return setError("Title is required");
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, type, content, imageUrl, tags, remixedFromId: remixFromId }),
      });
      if (!res.ok) {
        const d = await res.json();
        throw new Error(d.error || "Failed to create post");
      }
      const post = await res.json();
      router.push(`/post/${post.id}`);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium mb-2">Type</label>
        <div className="grid grid-cols-4 gap-3">
          {TYPES.map((t) => {
            const cfg = POST_TYPE_CONFIG[t];
            return (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                className={cn(
                  "flex flex-col items-center gap-1.5 p-3 rounded-xl border text-sm transition-all",
                  type === t
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-border text-muted-foreground hover:border-primary/40"
                )}
              >
                <span className="text-2xl">{cfg.emoji}</span>
                <span className="text-xs">{cfg.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1.5" htmlFor="title">
          Title <span className="text-destructive">*</span>
        </label>
        <input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Give your creation a name"
          className="w-full px-3 py-2 rounded-lg border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm"
          maxLength={100}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1.5" htmlFor="description">
          Description
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe your creation, how you made it, what tools you used..."
          rows={3}
          className="w-full px-3 py-2 rounded-lg border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm resize-none"
          maxLength={1000}
        />
      </div>

      {(type === "PROMPT" || type === "APP" || type === "WORKFLOW") && (
        <div>
          <label className="block text-sm font-medium mb-1.5" htmlFor="content">
            {type === "PROMPT" ? "Prompt text" : type === "APP" ? "App description / link" : "Workflow steps / export"}
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={
              type === "PROMPT"
                ? "Paste your full prompt here..."
                : type === "APP"
                ? "Describe the app or paste the URL..."
                : "Describe the workflow steps or paste an n8n/Make export..."
            }
            rows={6}
            className="w-full px-3 py-2 rounded-lg border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm resize-none font-mono"
          />
        </div>
      )}

      <div>
        <label className="block text-sm font-medium mb-1.5" htmlFor="imageUrl">
          Image URL {type === "ART" && <span className="text-destructive">*</span>}
        </label>
        <input
          id="imageUrl"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder="https://..."
          className="w-full px-3 py-2 rounded-lg border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm"
          type="url"
        />
        {imageUrl && (
          <div className="mt-2 rounded-lg overflow-hidden border h-40">
            <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" onError={() => setImageUrl("")} />
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1.5">Tags</label>
        <div className="flex flex-wrap gap-1.5 p-2 rounded-lg border bg-background min-h-[42px]">
          {tags.map((tag) => (
            <span
              key={tag}
              className="flex items-center gap-1 text-xs px-2 py-1 bg-muted rounded-md text-muted-foreground"
            >
              #{tag}
              <button type="button" onClick={() => setTags(tags.filter((t) => t !== tag))}>
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
          <input
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={addTag}
            placeholder={tags.length === 0 ? "Add tags (press Enter)..." : ""}
            className="flex-1 min-w-[120px] text-sm bg-transparent focus:outline-none"
          />
        </div>
        <p className="text-xs text-muted-foreground mt-1">Press Enter or comma to add a tag. Max 10 tags.</p>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm">{error}</div>
      )}

      {remixFromId && (
        <div className="p-3 rounded-lg bg-muted/50 text-sm text-muted-foreground">
          This will be marked as a remix of the original post.
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
      >
        {loading ? (
          "Publishing..."
        ) : (
          <>
            <Upload className="w-4 h-4" />
            Publish creation
          </>
        )}
      </button>
    </form>
  );
}
