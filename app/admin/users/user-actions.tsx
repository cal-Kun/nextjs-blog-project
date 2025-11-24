"use client";

import { useSession } from "next-auth/react";

export default function UserActions({
  id,
  role,
}: {
  id: number;
  role: string;
}) {
  const { data: session } = useSession();
  const currentUserId = session?.user?.id;

  const isSelf = Number(currentUserId) === id;

  async function deleteUser() {
    if (!confirm("Delete this account along with all its posts & comments?"))
      return;

    await fetch(`/api/user/${id}`, {
      method: "DELETE",
    });

    window.location.reload();
  }

  async function toggleRole() {
    const newRole = role === "ADMIN" ? "USER" : "ADMIN";

    await fetch(`/api/user/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: newRole }),
    });

    window.location.reload();
  }

  if (isSelf) {
    return <span className="text-gray-400 italic">(You)</span>;
  }

  return (
    <div className="flex gap-2">
      <button
        onClick={toggleRole}
        className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
      >
        {role === "ADMIN" ? "Set User" : "Set Admin"}
      </button>

      <button
        onClick={deleteUser}
        className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
      >
        Delete
      </button>
    </div>
  );
}
