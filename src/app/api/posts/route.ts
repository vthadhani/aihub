import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { title, description, type, content, imageUrl, tags, isFree, price, remixedFromId } = await req.json();

    if (!title?.trim()) return NextResponse.json({ error: "Title is required" }, { status: 400 });
    const validTypes = ["ART", "PROMPT", "APP", "WORKFLOW"];
    if (!validTypes.includes(type)) return NextResponse.json({ error: "Invalid type" }, { status: 400 });

    const post = await prisma.post.create({
      data: {
        title: title.trim(),
        description: description?.trim() || null,
        type,
        content: content?.trim() || null,
        imageUrl: imageUrl?.trim() || null,
        tags: Array.isArray(tags) ? tags.slice(0, 10) : [],
        isFree: isFree !== false,
        price: !isFree && price ? parseFloat(price) : null,
        authorId: session.user.id,
        remixedFromId: remixedFromId || null,
      },
    });

    return NextResponse.json(post, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
