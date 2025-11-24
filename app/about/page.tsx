import Image from "next/image";
import MotionWrapper, { SlideFadeDirectionWithExit } from "@/components/slideup";

export default function AboutPage() {
  return (
    <div className="min-h-screen px-6 py-12 sm:py-20 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-900">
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
            <h1 className="text-3xl font-bold text-center">About This Blog</h1>
            <p className="text-center text-gray-400 max-w-md">
              This blog is a simple demonstration built using Next.JS, showcasing posts from an open API. It aims to demonstrate basic routing, data fetching, and component structure with motion effects.
            </p>
          </div>
        </SlideFadeDirectionWithExit>

        <section>
          <MotionWrapper>
            <h2 className="text-xl font-semibold mb-4">Technologies Used</h2>
            <ul className="space-y-4">
              {[
                { name: "Next.js", description: "React framework for building web apps." },
                { name: "Tailwind CSS", description: "Utility-first CSS framework." },
                { name: "Framer Motion", description: "Animation library for React." },
              ].map((about, index) => (
                <SlideFadeDirectionWithExit key={index}>
                  <li className="bg-white dark:bg-neutral-900  p-4 border border-blue-500 rounded hover:shadow hover:bg-gray-100 hover:border-blue-600 hover:text-blue-600 transition">
                    <h3 className="text-lg font-medium">{about.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{about.description}</p>
                  </li>
                </SlideFadeDirectionWithExit>
              ))}
            </ul>
          </MotionWrapper>
        </section>
      </main>
    </div>
  );
}
