"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { cn, POST_TYPE_CONFIG } from "@/lib/utils";
import { Upload, X, DollarSign } from "lucide-react";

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
  const [isFree, setIsFree] = useState(true);
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function addTag(e: React.KeyboardEvent) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const tag = tagInput.trim().toLowerCase().replace(/[^a-z0-9-]/g, "");
      if (tag && !tags.includes(tag) && tags.length < 10) setTags([...tags, tag]);
      setTagInput("");
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return setError("Title is required");
    if (!isFree && (!price || parseFloat(price) <= 0)) return setError("Please set a valid price");
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title, description, type, content, imageUrl, tags,
          isFree, price: isFree ? null : parseFloat(price),
          remixedFromId: remixFromId,
        }),
      });
      if (!res.ok) { const d = await res.json(); throw new Error(d.error || "Failed"); }
      const post = await res.json();
      router.push(`/post/${post.id}`);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white rounded-xl border p-6">
      <div>
        <label className="block text-sm font-semibold mb-2 text-gray-900">Category</label>
        <div className="grid grid-cols-4 gap-3">
          {TYPES.map((t) => {
            const cfg = POST_TYPE_CONFIG[t];
            return (
              <button key={t} type="button" onClick={() => setType(t)}
                className={cn("flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 text-sm transition-all",
                  type === t ? "border-primary bg-primary/5" : "border-gray-200 hover:border-gray-300"
                )}
              >
                <span className="text-2xl">{cfg.emoji}</span>
                <span className="text-xs font-medium text-gray-700">{cfg.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-1.5 text-gray-900" htmlFor="title">
          Title <span className="text-red-500">*</span>
        </label>
        <input id="title" value={title} onChange={(e) => setTitle(e.target.value)}
          placeholder="Give your creation a name" maxLength={100}
          className="w-full px-3 py-2 rounded-lg border bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold mb-1.5 text-gray-900" htmlFor="description">Description</label>
        <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe your creation, tools used, what buyers get..." rows={3} maxLength={1000}
          className="w-full px-3 py-2 rounded-lg border bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm resize-none"
        />
      </div>

      {(type === "PROMPT" || type === "APP" || type === "WORKFLOW") && (
        <div>
          <label className="block text-sm font-semibold mb-1.5 text-gray-900" htmlFor="content">
            {type === "PROMPT" ? "Prompt text" : type === "APP" ? "App details / link" : "Workflow steps / export"}
          </label>
          <textarea id="content" value={content} onChange={(e) => setContent(e.target.value)} rows={6}
            placeholder={type === "PROMPT" ? "Paste your full prompt here..." : type === "APP" ? "Describe the app or paste the URL..." : "Describe the workflow steps..."}
            className="w-full px-3 py-2 rounded-lg border bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm resize-none font-mono"
          />
        </div>
      )}

      <div>
        <label className="block text-sm font-semibold mb-1.5 text-gray-900" htmlFor="imageUrl">
          Preview Image URL {type === "ART" && <span className="text-red-500">*</span>}
        </label>
        <input id="imageUrl" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)}
          placeholder="https://..." type="url"
          className="w-full px-3 py-2 rounded-lg border bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm"
        />
        {imageUrl && (
          <div className="mt-2 rounded-lg overflow-hidden border h-40">
            <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" onError={() => setImageUrl("")} />
          </div>
        )}
      </div>

      {/* Pricing */}
      <div>
        <label className="block text-sm font-semibold mb-2 text-gray-900">Pricing</label>
        <div className="flex gap-3 mb-3">
          <button type="button" onClick={() => setIsFree(true)}
            className={cn("flex-1 py-2 rounded-lg border-2 text-sm font-medium transition-all",
              isFree ? "border-primary bg-primary/5 text-primary" : "border-gray-200 text-gray-600"
            )}
          >
            Free
          </button>
          <button type="button" onClick={() => setIsFree(false)}
            className={cn("flex-1 py-2 rounded-lg border-2 text-sm font-medium transition-all",
              !isFree ? "border-primary bg-primary/5 text-primary" : "border-gray-200 text-gray-600"
            )}
          >
            Paid
          </button>
        </div>
        {!isFree && (
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)}
              placeholder="9.99" min="0.99" step="0.01"
              className="w-full pl-9 pr-4 py-2 rounded-lg border bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm"
            />
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-semibold mb-1.5 text-gray-900">Tags</label>
        <div className="flex flex-wrap gap-1.5 p-2 rounded-lg border bg-gray-50 min-h-[42px]">
          {tags.map((tag) => (
            <span key={tag} className="flex items-center gap-1 text-xs px-2 py-1 bg-white border rounded-md text-gray-600">
              #{tag}
              <button type="button" onClick={() => setTags(tags.filter((t) => t !== tag))}><X className="w-3 h-3" /></button>
            </span>
          ))}
          <input value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={addTag}
            placeholder={tags.length === 0 ? "Add tags (press Enter)..." : ""}
            className="flex-1 min-w-[120px] text-sm bg-transparent focus:outline-none"
          />
        </div>
        <p className="text-xs text-gray-400 mt-1">Max 10 tags. Press Enter to add.</p>
      </div>

      {error && <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm border border-red-200">{error}</div>}

      <button type="submit" disabled={loading}
        className="w-full py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
      >
        <Upload className="w-4 h-4" />
        {loading ? "Publishing..." : "Publish item"}
      </button>
    </form>
  );
}
