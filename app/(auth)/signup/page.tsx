"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AuthLayout from "@/components/authlayout";

export default function SignUpPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    setLoading(false);

    if (res.ok) {
      setMessage("✅ Registration successful! Redirecting...");
      setTimeout(() => router.push("/signin"), 1500);
    } else {
      setMessage(`❌ ${data.error || "Registration failed"}`);
    }
  }

  return (
    <AuthLayout>
      <form
        onSubmit={handleSubmit}
        className="space-y-5 w-full"
      >
        <h1 className="text-3xl font-bold text-center text-gray-800 dark:text-white">
          Create Account
        </h1>

        <input
          type="text"
          placeholder="Full Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="text-gray-800 dark:text-white w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="text-gray-800 dark:text-white w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="text-gray-800 dark:text-white w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-md font-medium hover:bg-blue-700 transition"
        >
          {loading ? "Processing..." : "Sign Up"}
        </button>

        {message && (
          <p className="text-center text-sm text-gray-700 dark:text-gray-300">{message}</p>
        )}

        <p className="text-sm text-center text-gray-600 dark:text-gray-400">
          Already have an account?{" "}
          <a href="/signin" className="text-blue-600 hover:underline">
            Sign In
          </a>
        </p>
      </form>
    </AuthLayout>
  );
}
