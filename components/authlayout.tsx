"use client";

import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-neutral text-white">
      <div className="bg-neutral p-8 rounded-lg shadow-lg w-full max-w-md">
        {children}
      </div>
      <Link href="/" className="mt-4 text-sm text-blue-400 hover:underline">
        ← Back to Home
      </Link>
    </div>
  );
}
