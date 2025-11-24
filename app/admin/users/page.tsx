import prisma from "@/lib/prisma";
import BackButton from "@/components/back-button";
import UserActions from "./user-actions";


export default async function AdminUsers() {
  const users = await prisma.user.findMany({
    orderBy: { id: "asc" },
  });

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 bg-gray-100 dark:bg-gray-800 border border-blue-500 rounded-xl shadow">
      <BackButton />

      <h1 className="text-3xl font-bold mb-6 dark:text-blue-600">
        Manage Users
      </h1>

      <table className="w-full border border-blue-500 rounded-xl overflow-hidden">
        <thead className="bg-blue-200 dark:bg-blue-900 text-black dark:text-white">
          <tr>
            <th className="p-3 border border-blue-500">ID</th>
            <th className="p-3 border border-blue-500">Name</th>
            <th className="p-3 border border-blue-500">Email</th>
            <th className="p-3 border border-blue-500">Role</th>
            <th className="p-3 border border-blue-500">Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr
              key={u.id}
              className="hover:bg-blue-50 dark:hover:bg-blue-950 transition"
            >
              <td className="border border-blue-500 p-3">{u.id}</td>
              <td className="border border-blue-500 p-3">{u.name}</td>
              <td className="border border-blue-500 p-3">{u.email}</td>
              <td className="border border-blue-500 p-3">{u.role}</td>
              <td className="border border-blue-500 p-3">
                <UserActions id={u.id} role={u.role ?? "USER"} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
