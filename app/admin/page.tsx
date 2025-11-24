import prisma from "@/lib/prisma";

export default async function AdminDashboard() {
  const totalPosts = await prisma.post.count();
  const totalUsers = await prisma.user.count();
  const totalComments = await prisma.comment.count();

  return (
    <div className="max-w-3xl mx-auto mt-10 space-y-6">
      <h1 className="text-3xl font-bold dark:text-blue-600 mb-4">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gray-100 dark:bg-gray-800 border border-blue-500 p-6 rounded-xl shadow transition">
          <h2 className="text-lg font-semibold dark:text-white">Total Posts</h2>
          <p className="text-4xl font-bold mt-2 dark:text-blue-400">
            {totalPosts}
          </p>
        </div>

        <div className="bg-gray-100 dark:bg-gray-800 border border-blue-500 p-6 rounded-xl shadow transition">
          <h2 className="text-lg font-semibold dark:text-white">Total Users</h2>
          <p className="text-4xl font-bold mt-2 dark:text-blue-400">
            {totalUsers}
          </p>
        </div>

        <div className="bg-gray-100 dark:bg-gray-800 border border-blue-500 p-6 rounded-xl shadow transition">
          <h2 className="text-lg font-semibold dark:text-white">Comments</h2>
          <p className="text-4xl font-bold mt-2 dark:text-blue-400">
            {totalComments}
          </p>
        </div>
      </div>

      <div className="flex gap-4 mt-8">
        <a
          href="/admin/posts"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded shadow"
        >
          Manage Posts
        </a>
        <a
          href="/admin/users"
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded shadow"
        >
          Manage Users
        </a>
      </div>
    </div>
  );
}
