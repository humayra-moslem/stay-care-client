
"use client";

import Link from "next/link";
import { signIn } from "@/lib/auth-client";
import { useState } from "react";
import { PawPrint } from "lucide-react";

export default function SignInPage() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const callbackUrl = new URLSearchParams(window.location.search).get(
      "callbackUrl",
    );
    const safeCallbackUrl = callbackUrl?.startsWith("/")
      ? callbackUrl
      : "/";

    try {
      const result = await signIn.email({
        email: formData.get("email") as string,
        password: formData.get("password") as string,
        callbackURL: safeCallbackUrl,
      });

      if (result.error) {
        setError(result.error.message || "Invalid credentials");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fffdf9] px-5 py-12">
      <div className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-8 shadow-lg shadow-stone-200/40">

        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-[#f27d52] text-white">
            <PawPrint size={30} />
          </div>

          <h1 className="text-3xl font-bold text-[#293241]">
            Welcome Back!
          </h1>

          <p className="mt-2 text-sm text-[#56616f]">
            Sign in to continue your community journey.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#293241]">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              required
              placeholder="Enter your email"
              className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm outline-none transition focus:border-[#f27d52] focus:ring-2 focus:ring-orange-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#293241]">
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              placeholder="Enter your password"
              className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm outline-none transition focus:border-[#f27d52] focus:ring-2 focus:ring-orange-100"
            />
          </div>

          {error && (
            <p className="text-sm text-red-500">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#f27d52] py-3 font-semibold text-white transition hover:bg-[#e46238] disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-[#56616f]">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-bold text-[#f27d52] hover:text-[#e46238]"
          >
            Register
          </Link>
        </div>

      </div>
    </main>
  );
}
