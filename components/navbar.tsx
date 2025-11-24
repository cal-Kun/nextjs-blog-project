"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Bell, User, LogOut, ChevronDown } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { signOut } from "next-auth/react";

type Notification = {
  id: number;
  type: string;
  message: string;
  read: boolean;
  createdAt: string;
  postId?: number | null;
  commentId?: number | null;
};

export default function Navbar() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [user, setUser] = useState<{
    id: number;
    name: string;
    email: string;
    image?: string;
    role?: string;
  } | null>(null);
  const [openMenu, setOpenMenu] = useState(false);
  const [openNotifications, setOpenNotifications] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  async function fetchUser() {
    try {
      const res = await fetch("/api/user");
      if (!res.ok) return setUser(null);
      const data = await res.json();
      setUser(data.user || null);
    } catch {
      setUser(null);
    }
  }

  async function fetchNotifications() {
    try {
      const res = await fetch("/api/notifications");
      if (!res.ok) return;
      const data = await res.json();
      setNotifications(data);
      setUnreadCount(data.filter((n: Notification) => !n.read).length);
    } catch {
    }
  }

  useEffect(() => {
    fetchUser();

    const handleStorage = (e: StorageEvent) => {
      if (e.key === "auth-event") {
        fetchUser();
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  useEffect(() => {
    if (user) {
      fetchNotifications();
      const interval = setInterval(fetchNotifications, 30000);
      return () => clearInterval(interval);
    }
  }, [user]);

  async function handleLogout() {
    try {
      await signOut({ redirect: false });
      await fetch("/api/logout", { method: "POST" });
      setUser(null);
      localStorage.setItem("auth-event", Date.now().toString());
      setOpenMenu(false);
      router.refresh();
    } catch (err) {
      console.error("Logout error:", err);
    }
  }

  async function handleNotificationClick(notif: Notification) {
    markAsRead(notif.id);
    setOpenNotifications(false);
    
    if (notif.postId) {
      router.push(`/post/${notif.postId}`);
    }
  }

  async function markAsRead(notificationId: number) {
    try {
      await fetch("/api/notifications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notificationId }),
      });
      fetchNotifications();
    } catch {
    }
  }

  async function markAllAsRead() {
    try {
      await fetch("/api/notifications", {
        method: "PUT",
      });
      fetchNotifications();
    } catch {
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-900 border-b border-gray-800 text-white">
      <div className="max-w-screen-xl mx-auto px-4 py-3 flex items-center justify-between">
        <span className="text-xl font-bold">MaiKu</span>

        <div className="hidden md:flex flex-1 justify-center px-4">
          <div className="relative w-full max-w-md">
            <Search
              size={18}
              className="absolute left-3 top-2.5 text-gray-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  router.push(`/search?query=${search}`);
                }
              }}
              placeholder="Search articles..."
              className="w-full bg-gray-800 text-sm text-white pl-10 pr-4 py-2 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          {user && (
            <div className="relative">
              <button
                onClick={() => {
                  setOpenNotifications(!openNotifications);
                  setOpenMenu(false);
                }}
                className="relative cursor-pointer hover:text-blue-400"
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
              </button>

              {openNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-gray-800 border border-gray-700 rounded-md shadow-md max-h-96 overflow-y-auto">
                  <div className="flex items-center justify-between p-3 border-b border-gray-700">
                    <h3 className="font-semibold">Notifications</h3>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllAsRead}
                        className="text-xs text-blue-400 hover:text-blue-300"
                      >
                        Mark all as read
                      </button>
                    )}
                  </div>
                  {notifications.length === 0 ? (
                    <p className="p-4 text-sm text-gray-400 text-center">
                      No notifications
                    </p>
                  ) : (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        onClick={() => handleNotificationClick(notif)}
                        className={`p-3 border-b border-gray-700 cursor-pointer hover:bg-gray-700 ${
                          !notif.read ? "bg-gray-750" : ""
                        }`}
                      >
                        <p className="text-sm">{notif.message}</p>
                        <p className="text-xs text-gray-400 mt-1">
                          {new Date(notif.createdAt).toLocaleString()}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          )}

          {user ? (
            <div className="relative">
              <button
                onClick={() => {
                  setOpenMenu(!openMenu);
                  setOpenNotifications(false);
                }}
                className="flex items-center gap-2 hover:text-blue-400"
              >
                {user.image ? (
                  <Image
                    src={user.image}
                    alt="profile"
                    width={28}
                    height={28}
                    className="rounded-full object-cover"
                  />
                ) : (
                  <User size={20} />
                )}
                <span className="hidden md:inline text-sm">{user.name}</span>
                <ChevronDown size={16} />
              </button>

              {openMenu && (
                <div className="absolute right-0 mt-2 w-40 bg-gray-800 border border-gray-700 rounded-md shadow-md">
                  <Link
                    href="/profile"
                    className="block px-4 py-2 hover:bg-gray-700 text-sm"
                    onClick={() => setOpenMenu(false)}
                  >
                    Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-gray-700 text-sm flex items-center gap-2"
                  >
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/signin"
                className="text-sm bg-blue-600 px-3 py-1.5 rounded-md hover:bg-blue-700 transition"
                onClick={() =>
                  localStorage.setItem("auth-event", Date.now().toString())
                }
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="text-sm border border-blue-600 px-3 py-1.5 rounded-md hover:bg-blue-700 hover:text-white transition"
                onClick={() =>
                  localStorage.setItem("auth-event", Date.now().toString())
                }
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
