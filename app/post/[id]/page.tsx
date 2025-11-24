"use client";

import type { ReactElement } from "react";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState, useEffect, use } from "react";
import { SlideFadeDirectionWithExit } from "@/components/slideup";

interface PostDetailProps {
  params: Promise<{ id: string }>;
}

interface Comment {
  id: number;
  content: string;
  createdAt: string;
  role?: string;
  author: {
    name: string;
    email: string;
    image?: string;
    role: string;
  };
  parentId?: number | null;
  replies?: Comment[];
}

interface Post {
  id: number;
  title: string;
  content: string;
  image?: string;
  author: {
    name: string;
    email: string;
    image?: string;
  };
}

function organizeComments(commentsData: Comment[]): Comment[] {
  const commentMap = new Map<number, Comment>();
  const topLevelComments: Comment[] = [];

  commentsData.forEach((comment: Comment) => {
    comment.replies = [];
    commentMap.set(comment.id, comment);
  });

  commentsData.forEach((comment: Comment) => {
    if (comment.parentId) {
      const parentComment = commentMap.get(comment.parentId);
      if (parentComment) {
        parentComment.replies?.push(comment);
      } else {
        topLevelComments.push(comment);
      }
    } else {
      topLevelComments.push(comment);
    }
  });

  function sortReplies(comment: Comment) {
    if (comment.replies && comment.replies.length > 0) {
      comment.replies.sort(
        (a, b) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      );
      comment.replies.forEach(sortReplies);
    }
  }

  topLevelComments.forEach(sortReplies);

  return topLevelComments;
}

export default function PostDetail({ params }: PostDetailProps) {
  const resolvedParams = use(params);
  const { data: session } = useSession();
  const router = useRouter();
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [commentContent, setCommentContent] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const isAuthor = session?.user?.email === post?.author.email;
  const [replyingTo, setReplyingTo] = useState<{
    id: number;
    name: string;
  } | null>(null);
  const [editingComment, setEditingComment] = useState<{
    id: number;
    content: string;
  } | null>(null);
  const [editContent, setEditContent] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const [postsRes, commentsRes] = await Promise.all([
          fetch(`/api/posts`),
          fetch(`/api/comments?postId=${resolvedParams.id}`),
        ]);

        const allPosts = await postsRes.json();
        const foundPost = allPosts.find(
          (p: Post) => p.id === Number(resolvedParams.id)
        );
        setPost(foundPost);

        const commentsData = await commentsRes.json();
        setComments(organizeComments(commentsData));
      } catch {
        console.error("Error fetching data:");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [resolvedParams.id]);

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this post?")) return;

    setDeleting(true);
    try {
      const res = await fetch(`/api/posts/${resolvedParams.id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        router.push("/post");
      } else {
        const err = await res.json();
        alert(err.error || "Failed to delete post");
      }
    } catch {
      alert("Error deleting post");
    } finally {
      setDeleting(false);
    }
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!commentContent.trim()) return;

    setSubmitting(true);
    try {
      const finalContent = replyingTo
        ? `@${replyingTo.name} ${commentContent}`
        : commentContent;

      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          postId: Number(resolvedParams.id),
          content: finalContent,
          parentId: replyingTo?.id || null,
        }),
      });

      if (res.ok) {
        const commentsRes = await fetch(
          `/api/comments?postId=${resolvedParams.id}`
        );
        const commentsData = await commentsRes.json();
        setComments(organizeComments(commentsData));
        setCommentContent("");
        setReplyingTo(null);
      } else {
        const err = await res.json();
        alert(err.error || "Failed to post comment");
      }
    } catch {
      alert("Error posting comment");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReply = (commentId: number, authorName: string) => {
    setReplyingTo({ id: commentId, name: authorName });
    setCommentContent("");
  };

  const cancelReply = () => {
    setReplyingTo(null);
    setCommentContent("");
  };

  const handleEditComment = (commentId: number, content: string) => {
    setEditingComment({ id: commentId, content });
    setEditContent(content);
  };

  const handleUpdateComment = async (commentId: number) => {
    if (!editContent.trim()) return;

    try {
      const res = await fetch(`/api/comments/${commentId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: editContent }),
      });

      if (res.ok) {
        const commentsRes = await fetch(
          `/api/comments?postId=${resolvedParams.id}`
        );
        const commentsData = await commentsRes.json();
        setComments(organizeComments(commentsData));
        setEditingComment(null);
        setEditContent("");
      } else {
        const err = await res.json();
        alert(err.error || "Failed to update comment");
      }
    } catch {
      alert("Error updating comment");
    }
  };

  const handleDeleteComment = async (commentId: number) => {
    if (!confirm("Are you sure you want to delete this comment?")) return;

    try {
      const res = await fetch(`/api/comments/${commentId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        const commentsRes = await fetch(
          `/api/comments?postId=${resolvedParams.id}`
        );
        const commentsData = await commentsRes.json();
        setComments(organizeComments(commentsData));
      } else {
        const err = await res.json();
        alert(err.error || "Failed to delete comment");
      }
    } catch {
      alert("Error deleting comment");
    }
  };

  const cancelEdit = () => {
    setEditingComment(null);
    setEditContent("");
  };

  const isPostAuthor = session?.user?.email === post?.author.email;
  const isAdmin = (session?.user as { role?: string })?.role === "ADMIN";
  const renderComment = (comment: Comment, depth: number = 0): ReactElement => {
    const maxDepth = 5;
    const isTopLevel = depth === 0;
    const borderClass = isTopLevel ? "border-blue-500" : "border-gray-400";
    const bgClass = isTopLevel
      ? "bg-white dark:bg-gray-900"
      : "bg-gray-50 dark:bg-gray-800";
    const indentClass = depth > 0 ? "ml-8 mt-2" : "";

    return (
      <div key={comment.id} className={`${indentClass}`}>
        <div
          className={`border-l-4 ${borderClass} pl-4 py-2 ${bgClass} rounded`}
        >
          {editingComment?.id === comment.id ? (
            <div>
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md p-2 mb-2"
                rows={isTopLevel ? 3 : 2}
              />
              <div className="flex gap-2">
                <button
                  onClick={() => handleUpdateComment(comment.id)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 text-sm rounded"
                >
                  Save
                </button>
                <button
                  onClick={cancelEdit}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 text-sm rounded"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  {comment.author.image && (
                    <Image
                      src={comment.author.image}
                      alt={comment.author.name}
                      width={isTopLevel ? 24 : 20}
                      height={isTopLevel ? 24 : 20}
                      className="rounded-full"
                    />
                  )}
                  <span
                    className={`font-semibold ${
                      isTopLevel ? "text-sm" : "text-xs"
                    } dark:text-white`}
                  >
                    {comment.author.name}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {new Date(comment.createdAt).toLocaleString()}
                  </span>
                </div>
                <div className="flex gap-2">
                  {session && depth < maxDepth && (
                    <button
                      onClick={() =>
                        handleReply(comment.id, comment.author.name)
                      }
                      className="px-2 py-1 rounded text-xs font-medium transition-all flex items-center gap-1 text-blue-400 border border-blue-500/40 hover:bg-blue-500/20"
                    >
                      ↩ Reply
                    </button>
                  )}

                  {session && session.user.email === comment.author.email && (
                    <>
                      <button
                        onClick={() =>
                          handleEditComment(comment.id, comment.content)
                        }
                        className="px-2 py-1 rounded text-xs font-medium transition-all flex items-center gap-1 text-green-400 border border-green-500/40 hover:bg-green-500/20"
                      >
                        ✎ Edit
                      </button>

                      <button
                        onClick={() => handleDeleteComment(comment.id)}
                        className="px-2 py-1 rounded text-xs font-medium transition-all flex items-center gap-1 text-red-400 border border-red-500/40 hover:bg-red-500/20"
                      >
                        🗑 Delete
                      </button>
                    </>
                  )}

                  {isAdmin && session?.user.email !== comment.author.email && (
                    <button
                      onClick={() => handleDeleteComment(comment.id)}
                      className="px-2 py-1 rounded text-xs font-medium transition-all flex items-center gap-1 text-red-400 border border-red-500/40 hover:bg-red-500/20"
                    >
                      🗑 Delete
                    </button>
                  )}

                  {isPostAuthor &&
                    !isAdmin &&
                    comment.author.email !== session?.user.email &&
                    comment.author.role !== "ADMIN" && (
                      <button
                        onClick={() => handleDeleteComment(comment.id)}
                        className="px-2 py-1 rounded text-xs font-medium transition-all flex items-center gap-1 text-red-400 border border-red-500/40 hover:bg-red-500/20"
                      >
                        🗑 Delete
                      </button>
                    )}
                </div>
              </div>
              <p
                className={`${
                  isTopLevel ? "text-gray-800" : "text-sm text-gray-800"
                } dark:text-gray-200`}
              >
                {comment.content}
              </p>
            </>
          )}
        </div>

        {replyingTo && session && comment.id === replyingTo.id && (
          <div className="ml-8 mt-2">
            <form
              onSubmit={handleCommentSubmit}
              className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg border border-gray-300 dark:border-gray-600"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-blue-600 dark:text-blue-400">
                  Replying to <strong>@{replyingTo.name}</strong>
                </span>
                <button
                  type="button"
                  onClick={cancelReply}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
              <textarea
                value={commentContent}
                onChange={(e) => setCommentContent(e.target.value)}
                placeholder={`Reply to ${replyingTo.name}...`}
                className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md p-2 mb-2"
                rows={2}
                required
                autoFocus
              />
              <button
                type="submit"
                disabled={submitting}
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 text-sm rounded disabled:opacity-50"
              >
                {submitting ? "Posting..." : "Post Reply"}
              </button>
            </form>
          </div>
        )}

        {comment.replies && comment.replies.length > 0 && (
          <div className="space-y-2">
            {comment.replies.map((reply) => renderComment(reply, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!post) return <p className="text-center mt-10">Post not found</p>;

  const canDelete =
    session?.user?.email === post.author.email ||
    (session?.user as { role?: string })?.role === "ADMIN";

  return (
    <div className="max-w-2xl mx-auto mt-10 space-y-6">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
            clipRule="evenodd"
          />
        </svg>
        Back
      </button>

      <SlideFadeDirectionWithExit>
        <div className="bg-gray-100 dark:bg-gray-800 border border-blue-500 transition-all p-6 rounded-xl shadow">
          {post.image && (
            <div className="w-full mb-4">
              <Image
                src={post.image}
                alt={post.title}
                width={800}
                height={600}
                className="w-full h-auto rounded-md"
                sizes="(max-width: 768px) 100vw, 700px"
              />
            </div>
          )}
          <h1 className="text-2xl font-bold mb-2 dark:text-blue-600">
            {post.title}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            By {post.author.name}
          </p>
          <p className="text-gray-800 dark:text-gray-200 whitespace-pre-line">
            {post.content}
          </p>

          {isAuthor && (
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => router.push(`/post/${post.id}/edit`)}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
              >
                Edit Post
              </button>
            </div>
          )}

          {canDelete && (
            <div className="mt-6 flex justify-end">
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Delete Post"}
              </button>
            </div>
          )}
        </div>
      </SlideFadeDirectionWithExit>

      <SlideFadeDirectionWithExit>
        <div className="bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 transition-all p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-4 dark:text-white">
            Comments ({comments.length})
          </h2>

          {session && !replyingTo && (
            <form onSubmit={handleCommentSubmit} className="mb-6">
              <textarea
                value={commentContent}
                onChange={(e) => setCommentContent(e.target.value)}
                placeholder="Write a comment..."
                className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md p-3 mb-2"
                rows={3}
                required
              />
              <button
                type="submit"
                disabled={submitting}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded disabled:opacity-50"
              >
                {submitting ? "Posting..." : "Post Comment"}
              </button>
            </form>
          )}

          {!session && (
            <p className="mb-6 text-gray-600 dark:text-gray-400">
              Please log in to comment.
            </p>
          )}

          <div className="space-y-4">
            {comments.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400">
                No comments yet.
              </p>
            ) : (
              comments.map((comment) => renderComment(comment, 0))
            )}
          </div>
        </div>
      </SlideFadeDirectionWithExit>
    </div>
  );
}
