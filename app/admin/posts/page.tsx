import prisma from "@/lib/prisma";
import DeleteButton from "./delete-button";
import BackButton from "@/components/back-button";

export default async function AdminPosts() {
  const posts = await prisma.post.findMany({
    include: { author: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 bg-gray-100 dark:bg-gray-800 border border-blue-500 rounded-xl shadow">
        <BackButton />
      <h1 className="text-3xl font-bold mb-6 dark:text-blue-600">
        Manage Posts
      </h1>

      <table className="w-full border border-blue-500 rounded-xl overflow-hidden">
        <thead className="bg-blue-200 dark:bg-blue-900 text-black dark:text-white">
          <tr>
            <th className="p-3 border border-blue-500">ID</th>
            <th className="p-3 border border-blue-500">Title</th>
            <th className="p-3 border border-blue-500">Author</th>
            <th className="p-3 border border-blue-500">Actions</th>
          </tr>
        </thead>

        <tbody>
          {posts.map((post) => (
            <tr
              key={post.id}
              className="hover:bg-blue-50 dark:hover:bg-blue-950 transition"
            >
              <td className="border border-blue-500 p-3">{post.id}</td>
              <td className="border border-blue-500 p-3">{post.title}</td>
              <td className="border border-blue-500 p-3">
                {post.author?.name}
              </td>
              <td className="border border-blue-500 p-3 space-x-2">
                <a
                  href={`/post/${post.id}`}
                  className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded shadow"
                >
                  View
                </a>

                <DeleteButton id={post.id} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
