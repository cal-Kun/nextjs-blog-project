"use client";
import React from "react";
import { SlideFadeDirectionWithExit } from "@/components/slideup";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br">
      <div className="w-full max-w-md">
        <SlideFadeDirectionWithExit>
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 border border-gray-200 dark:border-gray-700">
            {children}
          </div>
        </SlideFadeDirectionWithExit>
      </div>
    </div>
  );
}
