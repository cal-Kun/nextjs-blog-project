import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import prisma from "@/lib/prisma";
import { authOptions } from "@/lib/auth";

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const commentId = parseInt(id);
  const { content } = await req.json();

  if (!content) {
    return NextResponse.json({ error: "Content is required" }, { status: 400 });
  }

  const comment = await prisma.comment.findUnique({
    where: { id: commentId },
    include: { author: true },
  });

  if (!comment) {
    return NextResponse.json({ error: "Comment not found" }, { status: 404 });
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user || comment.authorId !== user.id) {
    return NextResponse.json(
      { error: "You can only edit your own comments" },
      { status: 403 }
    );
  }

  const updatedComment = await prisma.comment.update({
    where: { id: commentId },
    data: { content },
    include: {
      author: { select: { name: true, email: true, image: true } },
    },
  });

  return NextResponse.json(updatedComment);
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const commentId = parseInt(id);

  const comment = await prisma.comment.findUnique({
    where: { id: commentId },
    include: {
      author: true,
    },
  });

  if (!comment) {
    return NextResponse.json({ error: "Comment not found" }, { status: 404 });
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const isAdmin = user.role === "ADMIN";
  const isAuthor = comment.authorId === user.id;

  if (isAdmin) {
    await prisma.comment.delete({ where: { id: commentId } });
    return NextResponse.json({ message: "Comment deleted by admin" });
  }

  if (isAuthor) {
    await prisma.comment.delete({ where: { id: commentId } });
    return NextResponse.json({ message: "Comment deleted" });
  }

  const post = await prisma.post.findUnique({
    where: { id: comment.postId },
    include: { author: true },
  });

  const isPostAuthor = post?.author.email === user.email;

  if (isPostAuthor) {
    if (comment.author.role === "ADMIN") {
      return NextResponse.json(
        { error: "You cannot delete admin comments" },
        { status: 403 }
      );
    }

    await prisma.comment.delete({ where: { id: commentId } });
    return NextResponse.json({ message: "Comment deleted by post author" });
  }

  return NextResponse.json(
    { error: "You can only delete your own comments" },
    { status: 403 }
  );
}
