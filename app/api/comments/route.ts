import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/lib/auth";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const postId = searchParams.get("postId");

  if (!postId) {
    return NextResponse.json({ error: "postId required" }, { status: 400 });
  }

  const comments = await prisma.comment.findMany({
    where: { postId: parseInt(postId) },
    include: {
      author: {
        select: { name: true, email: true, image: true, role: true },
      },
    },
    orderBy: { createdAt: "asc" },
  });

  return NextResponse.json(comments);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { postId, content, parentId } = await req.json();

  if (!content || !postId)
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  const newComment = await prisma.comment.create({
    data: {
      content,
      post: { connect: { id: postId } },
      author: { connect: { id: user!.id } },
      ...(parentId && { parent: { connect: { id: parentId } } }),
    },
    include: {
      author: {
        select: { name: true, email: true, image: true, role: true },
      },
    },
  });

  if (parentId) {
    const parentComment = await prisma.comment.findUnique({
      where: { id: parentId },
      include: { author: true },
    });

    if (parentComment && parentComment.authorId !== user!.id) {
      await prisma.notification.create({
        data: {
          type: "comment_reply",
          message: `${user!.name} replied to your comment`,
          userId: parentComment.authorId,
          postId: postId,
          commentId: newComment.id,
        },
      });
    }
  } else {
    const post = await prisma.post.findUnique({
      where: { id: postId },
    });

    if (post && post.authorId !== user!.id) {
      await prisma.notification.create({
        data: {
          type: "post_comment",
          message: `${user!.name} commented on your post`,
          userId: post.authorId,
          postId: postId,
          commentId: newComment.id,
        },
      });
    }
  }

  return NextResponse.json(newComment);
}
