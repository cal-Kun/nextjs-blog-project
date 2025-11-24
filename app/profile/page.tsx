"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { SlideFadeDirectionWithExit } from "@/components/slideup";

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<{
    id: number;
    name: string;
    email: string;
    image?: string | null;
  } | null>(null);

  const [name, setName] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const [posts, setPosts] = useState<
    { id: number; title: string; createdAt: string }[]
  >([]);

  useEffect(() => {
    async function fetchUser() {
      const res = await fetch("/api/user");
      if (!res.ok) return router.push("/signin");

      const data = await res.json();
      if (!data.user) return router.push("/signin");

      setUser(data.user);
      setName(data.user.name);
      setPreview(data.user.image || null);
    }

    fetchUser();
  }, [router]);

  useEffect(() => {
    async function fetchPosts() {
      const res = await fetch("/api/user-posts");
      if (res.ok) {
        setPosts(await res.json());
      }
    }
    fetchPosts();
  }, []);

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;

    const formData = new FormData();
    formData.append("name", name);
    if (image) formData.append("image", image);

    const res = await fetch("/api/profile", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    if (res.ok) {
      setMessage("Profile updated!");
      setUser(data.user);
      router.refresh();
      setTimeout(() => setMessage(""), 2000);
    } else {
      setMessage(`❌ ${data.error}`);
    }
  }

  if (!user)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );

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
        <div className="bg-white dark:bg-gray-900 border border-blue-500 rounded-2xl shadow overflow-hidden">
          <div className="flex justify-between items-center px-6 py-4 border-b border-blue-500">
            <h1 className="text-2xl font-semibold">Profile</h1>
          </div>

          <div className="px-6 py-8 border-b border-blue-500 flex items-center gap-6">
            {preview ? (
              <Image
                src={preview}
                width={100}
                height={100}
                alt="profile"
                className="rounded-full border object-cover"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-gray-300 flex items-center justify-center">
                No Image
              </div>
            )}

            <div>
              <h2 className="text-xl font-semibold">{user.name}</h2>
              <p className="text-gray-600 dark:text-gray-300">{user.email}</p>

              <label className="text-blue-600 hover:underline cursor-pointer mt-2 inline-block">
                Change Photo
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="px-6 py-6 border-b border-blue-500">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm">Full Name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full mt-1 p-2 border rounded-md dark:bg-gray-800"
                  type="text"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
              >
                Save Changes
              </button>

              {message && (
                <p className="text-center text-sm text-gray-600 mt-2">
                  {message}
                </p>
              )}
            </form>
          </div>

          <div className="px-6 py-6">
            {posts.length === 0 && (
              <p className="text-gray-500">No posts yet.</p>
            )}
            <SlideFadeDirectionWithExit>
              <div className="space-y-4">
                {posts.map((post) => (
                  <div
                    key={post.id}
                    onClick={() => router.push(`/post/${post.id}`)}
                    className="border p-4 rounded-xl cursor-pointer hover:bg-gray-200 border-blue-500 hover:border-blue-600 hover:text-blue-600 transition"
                  >
                    <h3 className="text-lg font-semibold">{post.title}</h3>
                    <p className="text-sm text-gray-500">
                      {new Date(post.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            </SlideFadeDirectionWithExit>
          </div>
        </div>
      </SlideFadeDirectionWithExit>
    </div>
  );
}
