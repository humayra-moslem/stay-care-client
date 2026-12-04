
"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";

import { signOut, useSession } from "@/lib/auth-client";

import {
  CalendarDays,
  ChevronDown,
  Dog,
  LogIn,
  LogOut,
  Menu,
  PawPrint,
  ShieldCheck,
  Moon,
  Sun,
  UserRound,
  X,
} from "lucide-react";

const protectedLinks = [
  { label: "User Account", href: "/profile", icon: UserRound },
  { label: "Create Event", href: "/events/create", icon: ShieldCheck },
  { label: "Manage Events", href: "/events/manage", icon: ShieldCheck },
  { label: "Joined Events", href: "/events/joined", icon: ShieldCheck },
];

const themeChangeEvent = "staycare-theme-change";

function subscribeToTheme(callback: () => void) {
  window.addEventListener(themeChangeEvent, callback);
  return () => window.removeEventListener(themeChangeEvent, callback);
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerThemeSnapshot() {
  return false;
}

export function Navbar() {
  const router = useRouter();

  // Get real authentication session from Better Auth
  const { data: session, isPending } = useSession();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [logoutError, setLogoutError] = useState("");
  const isDark = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("staycare-theme");
    const shouldUseDark =
      savedTheme === "dark" ||
      (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches);

    document.documentElement.classList.toggle("dark", shouldUseDark);
    window.dispatchEvent(new Event(themeChangeEvent));
  }, []);

  const toggleTheme = () => {
    const nextIsDark = !getThemeSnapshot();
    document.documentElement.classList.toggle("dark", nextIsDark);
    window.localStorage.setItem("staycare-theme", nextIsDark ? "dark" : "light");
    window.dispatchEvent(new Event(themeChangeEvent));
  };

  const isLoggedIn = !!session?.user;

  const user = session?.user;

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Real Better Auth logout
  const handleLogout = async () => {
    try {
      setLogoutError("");

      await signOut();

      closeMenu();

      router.replace("/");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
      setLogoutError("Logout failed. Please try again.");
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-[#fffdf9]/95 backdrop-blur">
      <nav className="mx-auto grid max-w-7xl grid-cols-2 items-center px-5 py-3.5 lg:grid-cols-3 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="flex w-fit items-center gap-2.5"
        >
          <span className="flex size-12 items-center justify-center rounded-2xl bg-[#f27d52] text-white shadow-sm shadow-orange-200">
            <PawPrint size={25} strokeWidth={2.5} />
          </span>

          <span className="text-xl font-bold tracking-tight text-[#293241]">
            Stay<span className="text-[#f27d52]">Care</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden justify-center lg:flex">
          <Link
            href="/events"
            className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-[#56616f] transition hover:text-[#e46238]"
          >
            <CalendarDays size={19} />
            Upcoming Events
          </Link>
        </div>

        {/* Desktop Right Actions */}
        <div className="hidden items-center justify-end gap-3 lg:flex">
          {isPending ? (
            <span className="text-sm text-stone-400">Loading...</span>
          ) : !isLoggedIn ? (
            <Link
              href="/sign-in"
              className="flex items-center gap-2 rounded-xl bg-[#293241] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3d4b5e]"
            >
              <LogIn size={16} />
              Login
            </Link>
          ) : (
            <>
              {/* User Account Dropdown */}
              <details className="group relative">
                <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full p-1 outline-none transition hover:bg-orange-50 [&::-webkit-details-marker]:hidden">
                  <span className="flex size-12 items-center justify-center rounded-full border-2 border-[#f9c784] bg-[#fff0df] text-[#e46238]">
                    {user?.image ? (
                      <span
                        className="size-full rounded-full bg-cover bg-center"
                        style={{ backgroundImage: `url(${user.image})` }}
                        role="img"
                        aria-label={`${user.name || "User"}'s profile picture`}
                      />
                    ) : (
                      <Dog size={25} aria-hidden="true" />
                    )}
                  </span>

                  <div className="hidden text-left xl:block">
                    <p className="max-w-32 truncate text-sm font-bold text-[#293241]">
                      {user?.name || "My Account"}
                    </p>
                    <p className="max-w-32 truncate text-xs text-stone-400">
                      {user?.email}
                    </p>
                  </div>

                  <ChevronDown
                    size={17}
                    className="text-[#56616f] transition group-open:rotate-180"
                  />
                </summary>

                {/* Dropdown Content */}
                <div className="absolute right-0 top-full z-50 mt-3 w-64 rounded-2xl border border-stone-200 bg-white p-2 shadow-xl shadow-stone-200/50">
                  <div className="border-b border-stone-100 px-3 py-3">
                    <p className="text-sm font-bold text-[#293241]">
                      {user?.name || "My Account"}
                    </p>

                    <p className="truncate text-xs text-stone-400">
                      {user?.email}
                    </p>
                  </div>

                  <div className="py-1">
                    {protectedLinks.map((link) => {
                      const Icon = link.icon;

                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#56616f] transition hover:bg-orange-50 hover:text-[#e46238]"
                        >
                          <Icon size={17} className="text-[#f27d52]" />
                          {link.label}
                        </Link>
                      );
                    })}
                  </div>

                  {logoutError && (
                    <p className="px-3 py-2 text-xs text-red-500">
                      {logoutError}
                    </p>
                  )}

                  <div className="border-t border-stone-100 pt-1">
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-500 transition hover:bg-red-50"
                    >
                      <LogOut size={17} />
                      Logout
                    </button>
                  </div>
                </div>
              </details>
            </>
          )}
          <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex justify-end lg:hidden">
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={isMenuOpen}
            className="rounded-xl p-2 text-[#293241] hover:bg-orange-50"
          >
            {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="border-t border-stone-200 bg-[#fffdf9] p-5 lg:hidden">
          <div className="flex flex-col gap-2">
            <Link
              href="/events"
              onClick={closeMenu}
              className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#56616f] hover:bg-orange-50 hover:text-[#e46238]"
            >
              <CalendarDays size={19} />
              Upcoming Events
            </Link>

            {/* Session Loading */}
            {isPending ? (
              <p className="px-3 py-3 text-sm text-stone-400">
                Checking account...
              </p>
            ) : isLoggedIn ? (
              <>
                {/* User Information */}
                <div className="flex items-center gap-3 rounded-xl bg-orange-50 p-3">
                  <span className="flex size-11 items-center justify-center rounded-full bg-[#fff0df] text-[#e46238]">
                    {user?.image ? (
                      <span
                        className="size-full rounded-full bg-cover bg-center"
                        style={{ backgroundImage: `url(${user.image})` }}
                        role="img"
                        aria-label={`${user.name || "User"}'s profile picture`}
                      />
                    ) : (
                      <Dog size={23} aria-hidden="true" />
                    )}
                  </span>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#293241]">
                      {user?.name || "My Account"}
                    </p>
                    <p className="truncate text-xs text-stone-400">
                      {user?.email}
                    </p>
                  </div>
                </div>

                {/* Protected Links */}
                {protectedLinks.map((link) => {
                  const Icon = link.icon;

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={closeMenu}
                      className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#56616f] hover:bg-orange-50 hover:text-[#e46238]"
                    >
                      <Icon size={18} />
                      {link.label}
                    </Link>
                  );
                })}

                {logoutError && (
                  <p className="px-3 text-xs text-red-500">{logoutError}</p>
                )}
              </>
            ) : (
              <Link
                href="/sign-in"
                onClick={closeMenu}
                className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-[#293241] hover:bg-orange-50"
              >
                <LogIn size={18} />
                Login
              </Link>
            )}

            {/* Mobile Logout */}
            {!isPending && isLoggedIn && (
              <>
                <div className="my-2 border-t border-stone-200" />

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-500 hover:bg-red-50"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </>
            )}

            <ThemeToggle isDark={isDark} onToggle={toggleTheme} mobile />
          </div>
        </div>
      )}
    </header>
  );
}

function ThemeToggle({
  isDark,
  onToggle,
  mobile = false,
}: {
  isDark: boolean;
  onToggle: () => void;
  mobile?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={
        mobile
          ? "flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-[#293241] hover:bg-orange-50 dark:text-slate-100 dark:hover:bg-slate-800"
          : "inline-flex size-10 items-center justify-center rounded-xl border border-stone-200 text-[#293241] transition hover:border-[#f27d52] hover:bg-orange-50 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
      }
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
      {mobile && (isDark ? "Light theme" : "Dark theme")}
    </button>
  );
}
