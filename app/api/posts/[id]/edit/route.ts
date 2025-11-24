import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import prisma from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import fs from "fs";

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const postId = parseInt(id);

  const session = await getServerSession(authOptions);
  if (!session?.user?.email)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const post = await prisma.post.findUnique({
    where: { id: postId },
    include: { author: true },
  });

  if (!post)
    return NextResponse.json({ error: "Post not found" }, { status: 404 });

  if (post.author.email !== session.user.email)
    return NextResponse.json(
      { error: "Only the author can edit this post" },
      { status: 403 }
    );

  const formData = await req.formData();
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  const file = formData.get("image") as File | null;

  let imageUrl = post.image;

  if (file && file.size > 0) {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const filename = `${Date.now()}-${file.name}`;
    const filepath = `public/uploads/${filename}`;

    fs.writeFileSync(filepath, buffer);
    imageUrl = `/uploads/${filename}`;
  }

  const updated = await prisma.post.update({
    where: { id: postId },
    data: {
      title,
      content,
      image: imageUrl,
    },
  });

  return NextResponse.json(updated);
}
