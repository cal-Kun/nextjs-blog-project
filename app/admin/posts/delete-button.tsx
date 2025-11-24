"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DeleteButton({ id }: { id: number }) {
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    setDeleting(true);

    const res = await fetch(`/api/posts/${id}`, {
      method: "DELETE",
    });

    setDeleting(false);

    if (res.ok) {
      setOpen(false);
      router.refresh();
    } else {
      const err = await res.json();
      alert(err.error || "Failed to delete post");
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded"
      >
        Delete
      </button>

      {open && (
        <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg w-80 shadow-lg">
            <h2 className="text-lg font-bold mb-3">Confirm Delete</h2>
            <p className="text-sm mb-6 text-gray-600 dark:text-gray-300">
              Are you sure you want to delete this post and all its comments?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setOpen(false)}
                className="px-4 py-2 rounded border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                disabled={deleting}
                className="px-4 py-2 rounded bg-red-600 hover:bg-red-700 text-white disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
