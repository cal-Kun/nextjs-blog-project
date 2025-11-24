"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Flame,
  Info,
  HelpCircle,
  FileText,
  Shield,
  Plus
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <aside className="bg-gray-900 text-white w-60 h-screen fixed top-14 left-0 flex flex-col border-r border-gray-800 z-40">
      <div className="p-4 border-b border-gray-800">
        <h1 className="text-lg font-semibold">Menu</h1>
      </div>

      <nav className="flex flex-col mt-4 space-y-1">
        <SidebarLink href="/" icon={<Home size={20} />} active={isActive("/")}>
          Home
        </SidebarLink>

        <SidebarLink
          href="/post"
          icon={<Flame size={20} />}
          active={isActive("/post")}
        >
          Posts
        </SidebarLink> 

        <SidebarLink
          href="/post/new"
          icon={<Plus size={20} />}
          active={isActive("/post/new")}
        >
          Create Post
        </SidebarLink>
      </nav>

      <div className="border-t border-gray-800 my-4"></div>

      <nav className="flex flex-col space-y-1 px-4 pb-4 text-sm">
        <SidebarLink
          href="/about"
          icon={<Info size={18} />}
          active={isActive("/about")}
        >
          About
        </SidebarLink>

        <SidebarLink
          href="/faq"
          icon={<HelpCircle size={18} />}
          active={isActive("/faq")}
        >
          FAQ
        </SidebarLink>

        <SidebarLink
          href="/terms"
          icon={<FileText size={18} />}
          active={isActive("/terms")}
        >
          Terms of Service
        </SidebarLink>

        <SidebarLink
          href="/privacy"
          icon={<Shield size={18} />}
          active={isActive("/privacy")}
        >
          Privacy Policy
        </SidebarLink>
      </nav>
    </aside>
  );
}

function SidebarLink({
  href,
  icon,
  children,
  active,
}: {
  href: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-4 py-2 rounded-md transition-colors ${
        active
          ? "bg-gray-800 text-blue-400 border-l-4 border-blue-500"
          : "hover:bg-gray-800 text-gray-300 border-l-4 border-transparent hover:text-white"
      }`}
    >
      {icon}
      <span>{children}</span>
    </Link>
  );
}
