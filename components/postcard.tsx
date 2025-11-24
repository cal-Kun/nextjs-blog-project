import Image from "next/image";

export default function PostCard({ post }: { post: { id: number; title: string; content: string; image?: string; createdAt: string; author?: { name?: string } } }) {
  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
      <h2 className="text-xl font-semibold">{post.title}</h2>
      <p className="text-gray-500 text-sm mb-2">
        by {post.author?.name || "Unknown"} • {new Date(post.createdAt).toLocaleString()}
      </p>
      {post.image && (
        <div className="relative w-full h-48 mb-3">
          <Image src={post.image} alt={post.title} fill className="object-cover rounded" />
        </div>
      )}
      <p className="text-gray-700 dark:text-gray-300">{post.content}</p>
    </div>
  );
}
