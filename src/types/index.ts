import "next-auth";
import { PostType } from "@prisma/client";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email: string;
      name?: string | null;
      image?: string | null;
      username?: string | null;
    };
  }
}

export type PostWithAuthor = {
  id: string;
  title: string;
  description: string | null;
  type: PostType;
  content: string | null;
  imageUrl: string | null;
  tags: string[];
  published: boolean;
  viewCount: number;
  salesCount: number;
  price: number | null;
  isFree: boolean;
  rating: number;
  ratingCount: number;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
  authorId: string;
  remixedFromId: string | null;
  author: {
    id: string;
    name: string | null;
    username: string | null;
    image: string | null;
  };
  _count: {
    likes: number;
    comments: number;
    remixes: number;
  };
  likes?: { userId: string }[];
  bookmarks?: { userId: string }[];
};
