"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

export default function NewPostPage() {
  const { data: session } = useSession();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        setImage(data.url);
      } else {
        alert("Failed to upload image");
      }
    } catch {
      alert("Error uploading image");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ title, content, image }),
    });

    setLoading(false);

    if (res.ok) {
      router.push("/post");
    } else {
      const err = await res.json();
      alert("Failed to create post: " + (err.error || "Unknown error"));
    }
  };

  if (!session) {
    return <p className="text-center mt-10">You must log in to create a post.</p>;
  }

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-gray-100 dark:bg-gray-800 border border-blue-500
                      transition-all p-6 rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-4 dark:text-blue-600">Create New Post</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 rounded-md p-2"
          required
        />
        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 rounded-md p-2"
          rows={5}
          required
        />
        <div>
          <label className="block text-sm font-medium mb-2 dark:text-gray-300">
            Upload Image (optional)
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 rounded-md p-2"
          />
          {uploading && <p className="text-sm text-blue-600 mt-1">Uploading...</p>}
          {image && (
            <div className="mt-2">
              <img src={image} alt="Preview" className="w-32 h-32 object-cover rounded-md" />
            </div>
          )}
        </div>
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {loading ? "Saving..." : "Save Post"}
        </button>
      </form>
    </div>
  );
}
