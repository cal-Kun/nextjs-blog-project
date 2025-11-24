import prisma from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";
import { SlideFadeDirectionWithExit } from "@/components/slideup";

export default async function PostListPage() {
  const posts = await prisma.post.findMany({
    include: { author: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-extrabold mb-6 text-center">
        Latest <span className="text-blue-600">Posts</span>
      </h1>

      {posts.length === 0 && (
        <p className="text-center text-gray-500">No posts available.</p>
      )}

      <SlideFadeDirectionWithExit>
        <div className="space-y-7">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/post/${post.id}`}
              className="group flex flex-col sm:flex-row gap-5 hover:bg-gray-200 dark:bg-gray-800 
                       border border-blue-500 
                       hover:border-blue-600 transition-all 
                       rounded-xl p-4 shadow hover:shadow-lg cursor-pointer"
            >
              <div className="relative w-full sm:w-56 h-44 overflow-hidden rounded-lg">
                {post.image ? (
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover rounded-lg transition-transform duration-300 
                             group-hover:scale-110"
                  />
                ) : (
                  <div
                    className="w-full h-full bg-gray-300 dark:bg-gray-700 rounded-lg 
                                flex items-center justify-center text-gray-500 text-sm"
                  >
                    No Image
                  </div>
                )}

                <span
                  className="absolute top-2 left-2 bg-blue-600 text-white 
                               px-2 py-1 text-xs rounded-lg shadow"
                >
                  Blog
                </span>
              </div>

              <div className="flex flex-col justify-between flex-1">
                <div>
                  <h2
                    className="text-xl font-bold text-gray-900 dark:text-white 
                               group-hover:text-blue-600 transition"
                  >
                    {post.title}
                  </h2>

                  <p className="text-gray-600 dark:text-gray-500 mt-1 line-clamp-3">
                    {post.content}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-4 text-sm text-gray-500 dark:text-gray-500">
                  <span>
                    By {post.author?.name || "Unknown"} •{" "}
                    {new Date(post.createdAt).toLocaleDateString()}
                  </span>

                  <div className="flex gap-4">
                    <span className="flex items-center gap-1">
                      ❤️{" "}
                      <span className="text-gray-600 dark:text-gray-400">
                        12
                      </span>
                    </span>
                    <span className="flex items-center gap-1">
                      💬{" "}
                      <span className="text-gray-600 dark:text-gray-400">
                        3
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </SlideFadeDirectionWithExit>
    </div>
  );
}
