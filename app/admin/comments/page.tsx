"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ManageComments() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchComments = async () => {
    setLoading(true);
    const res = await fetch("/api/admin/comments");
    const data = await res.json();
    setComments(data);
    setLoading(false);
  };

  const deleteComment = async (id: number) => {
    if (!confirm("Delete this comment?")) return;

    const res = await fetch(`/api/admin/comments/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      setComments(comments.filter((c: { id: number }) => c.id !== id));
    }
  };

  useEffect(() => {
    fetchComments();
  }, []);

  return (
    <div className="p-10 text-white">
      <h1 className="text-3xl font-bold mb-6 text-blue-500">Manage Comments</h1>

      {loading ? (
        <p>Loading...</p>
      ) : comments.length === 0 ? (
        <p>No comments found.</p>
      ) : (
        <div className="space-y-4">
          {comments.map((c: { id: number; createdAt: string; author: { name: string }; postId: number; post: { title: string }; content: string }) => (
            <div
              key={c.id}
              className="bg-[#0f1a2b] border border-blue-700 p-5 rounded-lg shadow-md"
            >
              <div className="flex justify-between">
                <div>
                  <p className="text-gray-400 text-sm">
                    Comment ID: {c.id} • {new Date(c.createdAt).toLocaleString()}
                  </p>

                  <p className="mt-2"><strong>User:</strong> {c.author.name}</p>

                  <p className="mt-1">
                    <strong>Post:</strong>{" "}
                    <Link
                      href={`/post/${c.postId}`}
                      className="text-blue-400 underline"
                    >
                      {c.post.title}
                    </Link>
                  </p>

                  <p className="mt-3 bg-black/50 p-3 rounded">
                    {c.content}
                  </p>
                </div>

                <button
                  onClick={() => deleteComment(c.id)}
                  className="bg-red-600 h-fit px-4 py-2 rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
