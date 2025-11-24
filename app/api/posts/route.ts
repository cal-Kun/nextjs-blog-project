import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import prisma from "@/lib/prisma";
import { authOptions } from "@/lib/auth";

export async function GET() {
  const posts = await prisma.post.findMany({
    include: { author: { select: { name: true, email: true, image: true } } },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(posts);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  console.log("SESSION:", session?.user);

  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { title, content, image } = await req.json();

  if (!title || !content) {
    return NextResponse.json({ error: "Missing title or content" }, { status: 400 });
  }

  const post = await prisma.post.create({
    data: {
      title,
      content,
      image: image || null,
      author: { connect: { email: session.user.email } },
    },
  });

  return NextResponse.json(post);
}
