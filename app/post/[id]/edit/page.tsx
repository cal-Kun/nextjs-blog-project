"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Image from "next/image";

interface Post {
  id: number;
  title: string;
  content: string;
  image: string;
}

export default function EditPost() {
  const params = useParams();
  const id = Number(params.id);

  const router = useRouter();

  const [post, setPost] = useState<Post | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadPost() {
      const res = await fetch(`/api/posts`);
      const all: Post[] = await res.json();

      const found = all.find((p) => p.id === id);
      if (!found) return;

      setPost(found);
      setTitle(found.title);
      setContent(found.content);
      setPreview(found.image);
    }

    loadPost();
  }, [id]);

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const form = new FormData();
    form.append("title", title);
    form.append("content", content);
    if (image) form.append("image", image);

    const res = await fetch(`/api/posts/${id}/edit`, {
      method: "PUT",
      body: form,
    });

    setLoading(false);

    if (res.ok) {
      router.push(`/post/${id}`);
    } else {
      const err = await res.json();
      alert(err.error);
    }
  }

  if (!post) return <p className="mt-10 text-center">Loading...</p>;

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

      <div
        className="bg-gray-100 dark:bg-gray-800 
                 border border-blue-500 transition-all p-6 rounded-lg shadow"
      >
        <h1 className="text-2xl font-bold mb-4 dark:text-blue-600">
          Edit Post
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-300 dark:border-gray-600 
                     dark:bg-gray-700 rounded-md p-2"
            required
          />

          <textarea
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full border border-gray-300 dark:border-gray-600 
                     dark:bg-gray-700 rounded-md p-2"
            rows={5}
            required
          />

          <div>
            <label className="block text-sm font-medium mb-2 dark:text-gray-300">
              Replace Image (optional)
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={handleImage}
              className="w-full border border-gray-300 dark:border-gray-600 
                       dark:bg-gray-700 rounded-md p-2"
            />

            {preview && (
              <div className="mt-3">
                <Image
                  src={preview}
                  alt="preview"
                  width={300}
                  height={200}
                  className="rounded-md object-cover"
                />
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded w-full"
          >
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
}
