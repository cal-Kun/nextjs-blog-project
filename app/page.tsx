import Image from "next/image";
import MotionWrapper, { SlideFadeDirectionWithExit } from "@/components/slideup";
import Link from "next/link";
import prisma from "@/lib/prisma";

export default async function Home() {
  const posts = await prisma.post.findMany({
    include: { author: true },
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  return (
    <div className="min-h-screen px-6 py-12 sm:py-20">
      <main className="max-w-3xl mx-auto space-y-10">
        <SlideFadeDirectionWithExit>
          <div className="flex flex-col items-center gap-6">
            <Image
              className="dark:invert"
              src="/next.svg"
              alt="Next.js logo"
              width={180}
              height={38}
              priority
            />
            <h1 className="text-3xl font-bold text-center">Minimal Blog Starter</h1>
            <p className="text-center text-gray-600 max-w-md">
              A demo blog built with Next.JS using your own posts and content.
            </p>
            <Link
              className="inline-flex items-center gap-2 px-5 py-3 bg-black text-white text-sm rounded-full hover:bg-neutral-800 transition"
              href="/post"
              rel="noopener noreferrer"
            >
              <Image
                className="dark:invert"
                src="/vercel.svg"
                alt="Vercel"
                width={20}
                height={20}
              />
              See All Posts
            </Link>
            <a
              className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto md:w-[158px]"
              href="https://nextjs.org/docs"
              aria-label="Read Next.js Documentation"
              target="_blank"
              rel="noopener noreferrer"
            >
              📘 Read Docs
            </a>
          </div>
        </SlideFadeDirectionWithExit>

        <section>
          <MotionWrapper>
            <h2 className="text-xl font-semibold mb-4">Latest Posts</h2>
            {posts.length === 0 ? (
              <p className="text-center text-gray-500">No posts available yet.</p>
            ) : (
              <ul className="space-y-4">
                {posts.map((post) => (
                  <SlideFadeDirectionWithExit key={post.id}>
                    <li className="bg-white dark:bg-neutral-900 p-4 border border-blue-500 rounded hover:shadow hover:bg-gray-200 hover:border-blue-600 hover:text-blue-600 transition">
                      <Link href={`/post/${post.id}`}>
                        <div className="flex gap-4">
                          {post.image && (
                            <div className="relative w-20 h-20 flex-shrink-0 overflow-hidden rounded">
                              <Image
                                src={post.image}
                                alt={post.title}
                                fill
                                className="object-cover"
                              />
                            </div>
                          )}
                          <div className="flex-1">
                            <h3 className="text-lg font-medium">{post.title}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-500 mt-1 line-clamp-2">
                              {post.content}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                              By {post.author?.name || "Unknown"} • {new Date(post.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </Link>
                    </li>
                  </SlideFadeDirectionWithExit>
                ))}
              </ul>
            )}
          </MotionWrapper>
        </section>
      </main>

      <footer className="mt-12 flex gap-[24px] flex-wrap items-center justify-center">
        <SlideFadeDirectionWithExit>
          <a
            className="flex items-center gap-2 hover:underline hover:underline-offset-4"
            href="https://nextjs.org/learn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              aria-hidden
              src="/file.svg"
              alt="File icon"
              width={16}
              height={16}
            />
            Learn
          </a>
        </SlideFadeDirectionWithExit>
        <SlideFadeDirectionWithExit>
          <a
            className="flex items-center gap-2 hover:underline hover:underline-offset-4"
            href="https://vercel.com/templates?framework=next.js"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              aria-hidden
              src="/window.svg"
              alt="Window icon"
              width={16}
              height={16}
            />
            Examples
          </a>
        </SlideFadeDirectionWithExit>
        <SlideFadeDirectionWithExit>
          <a
            className="flex items-center gap-2 hover:underline hover:underline-offset-4"
            href="https://nextjs.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              aria-hidden
              src="/globe.svg"
              alt="Globe icon"
              width={16}
              height={16}
            />
            Go to nextjs.org →
          </a>
        </SlideFadeDirectionWithExit>
      </footer>
    </div>
  );
}
