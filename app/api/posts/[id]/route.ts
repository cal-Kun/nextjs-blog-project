import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import prisma from "@/lib/prisma";
import { authOptions } from "@/lib/auth";

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const postId = parseInt(id);

  const post = await prisma.post.findUnique({
    where: { id: postId },
    include: { author: true },
  });

  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const isAdmin = user.role === "ADMIN";
  const isAuthor = post.authorId === user.id;

  if (!isAdmin && !isAuthor) {
    return NextResponse.json(
      { error: "You don't have permission to delete this post" },
      { status: 403 }
    );
  }

  await prisma.comment.deleteMany({
    where: { postId: postId },
  });

  await prisma.post.delete({
    where: { id: postId },
  });

  if (isAdmin && !isAuthor) {
    await prisma.notification.create({
      data: {
        type: "post_deleted",
        message: `Your post "${post.title}" was deleted by an administrator`,
        userId: post.authorId,
      },
    });
  }

  return NextResponse.json({ message: "Post deleted successfully" });
}
