"use client";

import Link from "next/link";
import { TreePine, TrendingUp, Sparkles, Clock, ChevronRight, Star, ShoppingBag } from "lucide-react";
import { PostCard } from "@/components/cards/PostCard";
import { cn, formatCount, getAvatarColor, POST_TYPE_CONFIG } from "@/lib/utils";

const CATEGORIES = [
  { type: "art",      label: "AI Art",      emoji: "🎨", desc: "Generated images & illustrations",  color: "from-purple-500 to-purple-700" },
  { type: "prompt",   label: "Prompts",     emoji: "💬", desc: "Tested prompts for any AI model",   color: "from-emerald-500 to-emerald-700" },
  { type: "app",      label: "Apps & Tools",emoji: "⚙️",  desc: "Ready-to-use AI applications",     color: "from-blue-500 to-blue-700" },
  { type: "workflow", label: "Workflows",   emoji: "🔄", desc: "Automation & pipeline templates",   color: "from-amber-500 to-amber-700" },
];

export function HomePage({ trending, featured, newest, topSellers, stats }: any) {
  return (
    <main>
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 via-green-950 to-gray-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <TreePine className="w-8 h-8 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold">AI Forest</h1>
          </div>
          <p className="text-lg text-gray-300 mb-2">The marketplace for AI creations</p>
          <p className="text-sm text-gray-400 mb-8">Buy & sell AI art, prompts, apps and workflows</p>
          <div className="flex items-center justify-center gap-8 text-sm">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{formatCount(stats.users)}+</div>
              <div className="text-gray-400">Creators</div>
            </div>
            <div className="w-px h-8 bg-gray-700" />
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{formatCount(stats.posts)}+</div>
              <div className="text-gray-400">Items</div>
            </div>
            <div className="w-px h-8 bg-gray-700" />
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{formatCount(stats.sales)}+</div>
              <div className="text-gray-400">Sales</div>
            </div>
          </div>
        </div>

        {/* Trending grid in hero */}
        {trending.length > 0 && (
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-white font-semibold">
                <TrendingUp className="w-4 h-4 text-primary" />
                Trending Now
              </div>
              <Link href="/discover?sort=trending" className="text-sm text-gray-400 hover:text-white flex items-center gap-1">
                View all <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {trending.slice(0, 6).map((post: any) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <h2 className="text-xl font-bold text-gray-900 mb-5">Browse by category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORIES.map(({ type, label, emoji, desc, color }) => (
            <Link key={type} href={`/discover?type=${type}`}
              className="group relative overflow-hidden rounded-xl p-5 text-white bg-gradient-to-br hover:scale-[1.02] transition-transform"
              style={{ background: `linear-gradient(135deg, var(--tw-gradient-from), var(--tw-gradient-to))` }}
            >
              <div className={cn("absolute inset-0 bg-gradient-to-br opacity-90", color)} />
              <div className="relative">
                <span className="text-3xl mb-3 block">{emoji}</span>
                <p className="font-bold text-base">{label}</p>
                <p className="text-xs text-white/75 mt-1">{desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 pb-12 grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-10">
          {/* Featured */}
          {featured.length > 0 && (
            <section>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                  <h2 className="text-lg font-bold text-gray-900">Featured Items</h2>
                </div>
                <Link href="/discover?featured=true" className="text-sm text-primary hover:underline flex items-center gap-1">
                  See all <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {featured.map((post: any) => <PostCard key={post.id} post={post} />)}
              </div>
            </section>
          )}

          {/* New items */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-500" />
                <h2 className="text-lg font-bold text-gray-900">New Arrivals</h2>
              </div>
              <Link href="/discover?sort=new" className="text-sm text-primary hover:underline flex items-center gap-1">
                See all <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {newest.map((post: any) => <PostCard key={post.id} post={post} />)}
            </div>
          </section>

          {/* More trending */}
          {trending.length > 6 && (
            <section>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <h2 className="text-lg font-bold text-gray-900">More Trending</h2>
                </div>
                <Link href="/discover?sort=trending" className="text-sm text-primary hover:underline flex items-center gap-1">
                  See all <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {trending.slice(6, 12).map((post: any) => <PostCard key={post.id} post={post} />)}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Top sellers */}
          <div className="bg-white rounded-xl border p-4">
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              <h3 className="font-bold text-gray-900">Top Sellers</h3>
            </div>
            <div className="space-y-3">
              {topSellers.map((seller: any, i: number) => (
                <Link key={seller.id} href={`/creators/${seller.username || seller.id}`}
                  className="flex items-center gap-3 hover:bg-gray-50 rounded-lg p-1.5 transition-colors"
                >
                  <span className="text-xs font-bold text-gray-400 w-4">{i + 1}</span>
                  <div className={cn("w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0", getAvatarColor(seller.name || "U"))}>
                    {(seller.name || "U")[0].toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{seller.name}</p>
                    <p className="text-xs text-gray-400">{formatCount(seller._count.posts)} items</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Sell CTA */}
          <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-xl p-5 text-white">
            <ShoppingBag className="w-6 h-6 mb-3 text-green-200" />
            <h3 className="font-bold text-lg mb-1">Start Selling</h3>
            <p className="text-sm text-green-100 mb-4">Share your AI creations and earn money from every sale.</p>
            <Link href="/upload" className="block text-center bg-white text-green-700 font-semibold text-sm py-2 rounded-lg hover:bg-green-50 transition-colors">
              Upload now
            </Link>
          </div>

          {/* Category quick links */}
          <div className="bg-white rounded-xl border p-4">
            <h3 className="font-bold text-gray-900 mb-3">Categories</h3>
            <div className="space-y-1">
              {Object.entries(POST_TYPE_CONFIG).map(([type, cfg]) => (
                <Link key={type} href={`/discover?type=${type.toLowerCase()}`}
                  className="flex items-center justify-between px-2 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                >
                  <span className="flex items-center gap-2">
                    <span>{cfg.emoji}</span>
                    <span className="text-gray-700">{cfg.label}</span>
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
