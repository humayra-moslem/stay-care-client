
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signUp } from "@/lib/auth-client";
import Swal from "sweetalert2";
import { PawPrint, UserRound, Mail, Image as ImageIcon, Lock } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [password, setPassword] = useState("");

  // Password validation
  const passwordRequirements = [
    {
      label: "At least one uppercase letter (A-Z)",
      valid: /[A-Z]/.test(password),
    },
    {
      label: "At least one lowercase letter (a-z)",
      valid: /[a-z]/.test(password),
    },
    {
      label: "Minimum 6 characters length",
      valid: password.length >= 6,
    },
  ];

  const isPasswordValid = passwordRequirements.every(
    (item) => item.valid
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!isPasswordValid) {
      await Swal.fire({
        icon: "error",
        title: "Invalid Password!",
        text: "Please fulfill all password requirements.",
        confirmButtonColor: "#f27d52",
      });
      return;
    }

    setLoading(true);

    const formData = new FormData(e.currentTarget);

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const photoURL = formData.get("photoURL") as string;

    try {
      const result = await signUp.email({
        name,
        email,
        password,
        image: photoURL,
        callbackURL: "/",
      });

      if (result.error) {
        await Swal.fire({
          icon: "error",
          title: "Registration Failed!",
          text: result.error.message || "Something went wrong.",
          confirmButtonColor: "#f27d52",
        });
        return;
      }

      await Swal.fire({
        icon: "success",
        title: "Registration Successful!",
        text: "Welcome to StayCare Community!",
        confirmButtonColor: "#f27d52",
      });

      router.push("/");
      router.refresh();

    } catch {
      await Swal.fire({
        icon: "error",
        title: "Oops!",
        text: "Something went wrong. Please try again.",
        confirmButtonColor: "#f27d52",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fffdf9] px-5 py-12">

      <div className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-7 shadow-lg shadow-stone-200/40 sm:p-9">

        {/* Header */}
        <div className="mb-7 text-center">

          <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-[#f27d52] text-white shadow-sm shadow-orange-200">
            <PawPrint size={30} />
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-[#293241]">
            Join StayCare!
          </h1>

          <p className="mt-2 text-sm text-[#56616f]">
            Create an account and become part of our community.
          </p>

        </div>

        {/* Register Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Name */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#293241]">
              Full Name
            </label>

            <div className="relative">
              <UserRound
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
              />

              <input
                type="text"
                name="name"
                required
                placeholder="Enter your full name"
                className="w-full rounded-xl border border-stone-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#f27d52] focus:ring-2 focus:ring-orange-100"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#293241]">
              Email Address
            </label>

            <div className="relative">
              <Mail
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
              />

              <input
                type="email"
                name="email"
                required
                placeholder="Enter your email"
                className="w-full rounded-xl border border-stone-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#f27d52] focus:ring-2 focus:ring-orange-100"
              />
            </div>
          </div>

          {/* Photo URL */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#293241]">
              Profile Photo URL
            </label>

            <div className="relative">
              <ImageIcon
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
              />

              <input
                type="url"
                name="photoURL"
                required
                placeholder="https://example.com/photo.jpg"
                className="w-full rounded-xl border border-stone-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#f27d52] focus:ring-2 focus:ring-orange-100"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#293241]">
              Password
            </label>

            <div className="relative">
              <Lock
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
              />

              <input
                type="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Create a password"
                className="w-full rounded-xl border border-stone-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#f27d52] focus:ring-2 focus:ring-orange-100"
              />
            </div>

            {/* Password Requirements */}
            <div className="mt-3 space-y-2 rounded-xl bg-stone-50 p-3">

              <p className="mb-2 text-xs font-bold text-[#293241]">
                Password must contain:
              </p>

              {passwordRequirements.map((item) => (
                <div
                  key={item.label}
                  className={`flex items-center gap-2 text-xs ${
                    item.valid ? "text-green-600" : "text-stone-400"
                  }`}
                >
                  <span className="font-bold">
                    {item.valid ? "✓" : "○"}
                  </span>
                  {item.label}
                </div>
              ))}

            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#f27d52] py-3 font-semibold text-white shadow-sm transition hover:bg-[#e46238] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>

        {/* Login Link */}
        <div className="mt-6 text-center text-sm text-[#56616f]">
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="font-bold text-[#f27d52] transition hover:text-[#e46238]"
          >
            Sign In
          </Link>
        </div>

    

      </div>
    </main>
  );
}
