"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Sparkles, Search, Upload, LogOut, User, Bookmark } from "lucide-react";
import { getAvatarColor } from "@/lib/utils";

export function Navbar() {
  const { data: session } = useSession();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
            <Sparkles className="w-5 h-5 text-primary" />
            <span>
              ai<span className="text-primary">hub</span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/discover" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Discover
            </Link>
            <Link href="/creators" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Creators
            </Link>
          </nav>
        </div>

        <div className="flex-1 max-w-sm hidden md:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search creations..."
              className="w-full pl-9 pr-4 py-1.5 text-sm bg-muted rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          {session ? (
            <>
              <Link
                href="/upload"
                className="flex items-center gap-2 text-sm px-3 py-1.5 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
              >
                <Upload className="w-4 h-4" />
                <span className="hidden sm:inline">Share</span>
              </Link>
              <div className="relative group">
                <button className="flex items-center gap-2">
                  {session.user.image ? (
                    <img
                      src={session.user.image}
                      alt={session.user.name || ""}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  ) : (
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-medium ${getAvatarColor(
                        session.user.name || session.user.email
                      )}`}
                    >
                      {(session.user.name || session.user.email)[0].toUpperCase()}
                    </div>
                  )}
                </button>
                <div className="absolute right-0 top-full mt-1 w-48 bg-popover border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <div className="p-2">
                    <div className="px-2 py-1.5 text-xs text-muted-foreground truncate">
                      {session.user.email}
                    </div>
                    <Link
                      href={`/creators/${session.user.username || session.user.id}`}
                      className="flex items-center gap-2 px-2 py-1.5 text-sm rounded hover:bg-muted transition-colors"
                    >
                      <User className="w-4 h-4" />
                      Profile
                    </Link>
                    <Link
                      href="/bookmarks"
                      className="flex items-center gap-2 px-2 py-1.5 text-sm rounded hover:bg-muted transition-colors"
                    >
                      <Bookmark className="w-4 h-4" />
                      Bookmarks
                    </Link>
                    <button
                      onClick={() => signOut({ callbackUrl: "/" })}
                      className="w-full flex items-center gap-2 px-2 py-1.5 text-sm rounded hover:bg-muted transition-colors text-destructive"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign out
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <Link
                href="/auth/login"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Sign in
              </Link>
              <Link
                href="/auth/register"
                className="text-sm px-3 py-1.5 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
              >
                Join free
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
