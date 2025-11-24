import prisma from "@/lib/prisma";

type SearchParams = Promise<{
  query?: string;
}>;

export default async function SearchPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { query = "" } = await searchParams;

  const posts = await prisma.post.findMany({
    where: {
      OR: [
        { title: { contains: query } },
        { content: { contains: query } },
        { author: { name: { contains: query } } },
      ],
    },
    include: { author: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-xl font-bold mb-4">
        Search results for: <span className="text-blue-500">{query}</span>
      </h1>

      {posts.length === 0 && (
        <p className="text-gray-500">No matching posts found.</p>
      )}

      {posts.map((post) => (
        <a
          key={post.id}
          href={`/post/${post.id}`}
          className="block border border-blue-500 p-4 mb-3 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 hover:text-blue-600 hover:border-blue-600 transition"
        >
          <h2 className="text-lg font-semibold">{post.title}</h2>
          <p className="text-gray-600 line-clamp-2">{post.content}</p>
          <p className="text-sm text-gray-400 mt-1">
            By {post.author?.name} — {new Date(post.createdAt).toLocaleString()}
          </p>
        </a>
      ))}
    </div>
  );
}
