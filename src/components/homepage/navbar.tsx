// "use client";

// import Link from "next/link";
// import { useState } from "react";
// import {
//   CalendarDays,
//   ChevronDown,
//   Dog,
//   LogIn,
//   LogOut,
//   Menu,
//   PawPrint,
//   ShieldCheck,
//   UserRound,
//   X,
// } from "lucide-react";

// const protectedLinks = [
//   { label: "Create Event", href: "/events/create" },
//   { label: "Manage Events", href: "/events/manage" },
//   { label: "Joined Events", href: "/events/joined" },
// ];

// export function Navbar() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const closeMenu = () => setIsMenuOpen(false);

//   return (
//     <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-[#fffdf9]/95 backdrop-blur">
//       <nav
//         className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-8"
//         aria-label="Main navigation"
//       >
//         <Link
//           href="/"
//           className="flex items-center gap-2.5"
//           onClick={closeMenu}
//         >
//           <span className="flex size-10 items-center justify-center rounded-2xl bg-[#f27d52] text-white shadow-sm shadow-orange-200">
//             <PawPrint size={21} strokeWidth={2.5} aria-hidden="true" />
//           </span>
//           <span className="text-xl font-bold tracking-tight text-[#293241]">
//             Stay<span className="text-[#f27d52]">Care</span>
//           </span>
//         </Link>
//         <button
//           type="button"
//           className="rounded-xl p-2 text-[#293241] transition hover:bg-orange-50 lg:hidden"
//           aria-label={
//             isMenuOpen ? "Close navigation menu" : "Open navigation menu"
//           }
//           aria-expanded={isMenuOpen}
//           onClick={() => setIsMenuOpen((open) => !open)}
//         >
//           {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
//         </button>
//         <div
//           className={`${isMenuOpen ? "flex" : "hidden"} absolute inset-x-0 top-[68px] flex-col gap-2 border-b border-stone-200 bg-[#fffdf9] p-5 lg:static lg:flex lg:flex-row lg:items-center lg:gap-7 lg:border-0 lg:bg-transparent lg:p-0`}
//         >
//           <Link
//             href="/events"
//             onClick={closeMenu}
//             className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium text-[#56616f] transition hover:bg-orange-50 hover:text-[#e46238]"
//           >
//             <CalendarDays size={17} aria-hidden="true" />
//             Upcoming Events
//           </Link>

//           <div className="mt-2 border-t border-stone-200 pt-3 lg:mt-0 lg:ml-2 lg:border-0 lg:pt-0">
//             {!isLoggedIn ? (
//               <button
//                 type="button"
//                 onClick={() => setIsLoggedIn(true)}
//                 className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#293241] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3d4b5e] lg:w-auto"
//               >
//                 <LogIn size={16} aria-hidden="true" />
//                 Login
//               </button>
//             ) : (
//               <details className="relative">
//                 <summary className="flex cursor-pointer list-none items-center gap-2 rounded-xl px-1 py-1 text-sm font-semibold text-[#293241] outline-none transition hover:bg-orange-50 [&::-webkit-details-marker]:hidden">
//                   <span className="flex size-9 items-center justify-center rounded-full bg-[#f9c784] text-[#74472d] ring-2 ring-white">
//                     <Dog size={19} aria-hidden="true" />
//                   </span>
//                   <span className="hidden sm:inline">My account</span>
//                   <ChevronDown size={16} aria-hidden="true" />
//                 </summary>
//                 <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-stone-200 bg-white p-1.5 shadow-xl shadow-stone-200/50">
//                   <div className="px-3 pb-1.5 pt-2 text-xs font-semibold uppercase tracking-wider text-stone-400">
//                     Event dashboard
//                   </div>
//                   {protectedLinks.map((link) => (
//                     <Link
//                       key={link.href}
//                       href={link.href}
//                       onClick={closeMenu}
//                       className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-[#56616f] hover:bg-orange-50 hover:text-[#e46238]"
//                     >
//                       <ShieldCheck
//                         size={16}
//                         className="text-[#f27d52]"
//                         aria-hidden="true"
//                       />
//                       {link.label}
//                     </Link>
//                   ))}
//                   <div className="my-1 border-t border-stone-100" />
//                   {/* <Link
//                     href="/profile"
//                     onClick={closeMenu}
//                     className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-[#56616f] hover:bg-orange-50 hover:text-[#e46238]"
//                   >
//                     <UserRound size={16} aria-hidden="true" />
//                     Profile
//                   </Link> */}
//                   <button
//                     type="button"
//                     onClick={() => setIsLoggedIn(false)}
//                     className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm text-[#56616f] hover:bg-red-50 hover:text-red-600"
//                   >
//                     <LogOut size={16} aria-hidden="true" />
//                     Logout
//                   </button>
//                 </div>
//               </details>
//             )}
//           </div>
//         </div>
//       </nav>
//     </header>

//   );
// }

// "use client";

// import Link from "next/link";
// import { useState } from "react";
// import {
//   CalendarDays,
//   ChevronDown,
//   Dog,
//   LogIn,
//   LogOut,
//   Menu,
//   Moon,
//   PawPrint,
//   ShieldCheck,
//   UserRound,
//   X,
// } from "lucide-react";

// const protectedLinks = [
//   { label: "User Account", href: "/profile", icon: UserRound },
//   { label: "Create Event", href: "/events/create", icon: ShieldCheck },
//   { label: "Manage Events", href: "/events/manage", icon: ShieldCheck },
//   { label: "Joined Events", href: "/events/joined", icon: ShieldCheck },
// ];

// export function Navbar() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const closeMenu = () => setIsMenuOpen(false);

//   return (
//     <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-[#fffdf9]/95 backdrop-blur">
//       <nav className="mx-auto grid max-w-7xl grid-cols-2 items-center px-5 py-3.5 lg:grid-cols-3 lg:px-8">

//         {/* Logo */}
//         <Link
//           href="/"
//           onClick={closeMenu}
//           className="flex w-fit items-center gap-2.5"
//         >
//           <span className="flex size-12 items-center justify-center rounded-2xl bg-[#f27d52] text-white shadow-sm shadow-orange-200">
//             <PawPrint size={25} strokeWidth={2.5} />
//           </span>

//           <span className="text-xl font-bold tracking-tight text-[#293241]">
//             Stay<span className="text-[#f27d52]">Care</span>
//           </span>
//         </Link>

//         {/* Desktop Center Navigation */}
//         <div className="hidden justify-center lg:flex">
//           <Link
//             href="/events"
//             className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-[#56616f] transition hover:text-[#e46238]"
//           >
//             <CalendarDays size={19} />
//             Upcoming Events
//           </Link>
//         </div>

//         {/* Desktop Right Actions */}
//         <div className="hidden items-center justify-end gap-3 lg:flex">

//           {/* Dark mode button */}
//           <button
//             type="button"
//             aria-label="Dark mode"
//             className="flex size-12 items-center justify-center rounded-full border border-slate-200 bg-white text-indigo-600 shadow-sm transition hover:bg-orange-50"
//           >
//             <Moon size={21} />
//           </button>

//           {/* {!isLoggedIn ? (
//             <button
//               type="button"
//               onClick={() => setIsLoggedIn(true)}
//               className="flex items-center gap-2 rounded-xl bg-[#f27d52] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#e46238]"
//             >
//               <LogIn size={17} />
//               Login
//             </button>
//           ) : ( */}
//           {!isLoggedIn ? (
//             <Link
//               href="/sign-in"
//               onClick={closeMenu}
//               className="flex items-center gap-2 rounded-xl bg-[#293241] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3d4b5e]"
//             >
//               <LogIn size={16} />
//               Login
//             </Link>
//           ) : (
//             <>
//               {/* User Account Dropdown */}
//               <details className="group relative">
//                 <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full p-1 outline-none transition hover:bg-orange-50 [&::-webkit-details-marker]:hidden">

//                   <span className="flex size-12 items-center justify-center rounded-full border-2 border-[#f9c784] bg-[#fff0df] text-[#e46238]">
//                     <Dog size={25} />
//                   </span>

//                   <ChevronDown
//                     size={17}
//                     className="text-[#56616f] transition group-open:rotate-180"
//                   />
//                 </summary>

//                 {/* Dropdown Content */}
//                 <div className="absolute right-0 top-full mt-3 w-60 rounded-2xl border border-stone-200 bg-white p-2 shadow-xl shadow-stone-200/50">

//                   <div className="border-b border-stone-100 px-3 py-3">
//                     <p className="text-sm font-bold text-[#293241]">
//                       My Account
//                     </p>
//                     <p className="text-xs text-stone-400">
//                       Manage your account and events
//                     </p>
//                   </div>

//                   <div className="py-1">
//                     {protectedLinks.map((link) => {
//                       const Icon = link.icon;

//                       return (
//                         <Link
//                           key={link.href}
//                           href={link.href}
//                           className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#56616f] transition hover:bg-orange-50 hover:text-[#e46238]"
//                         >
//                           <Icon size={17} className="text-[#f27d52]" />
//                           {link.label}
//                         </Link>
//                       );
//                     })}
//                   </div>

//                   <div className="border-t border-stone-100 pt-1">
//                     <button
//                       type="button"
//                       onClick={() => setIsLoggedIn(false)}
//                       className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-500 transition hover:bg-red-50"
//                     >
//                       <LogOut size={17} />
//                       Logout
//                     </button>
//                   </div>
//                 </div>
//               </details>

//               {/* Logout Button */}
//               <button
//                 type="button"
//                 onClick={() => setIsLoggedIn(false)}
//                 className="flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-500 transition hover:border-red-200 hover:bg-red-50"
//               >
//                 <LogOut size={17} />
//                 Logout
//               </button>
//             </>
//           )}
//         </div>

//         {/* Mobile Toggle */}
//         <div className="flex justify-end lg:hidden">
//           <button
//             type="button"
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//             aria-label="Toggle navigation"
//             aria-expanded={isMenuOpen}
//             className="rounded-xl p-2 text-[#293241] hover:bg-orange-50"
//           >
//             {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
//           </button>
//         </div>
//       </nav>

//       {/* Mobile Navigation */}
//       {isMenuOpen && (
//         <div className="border-t border-stone-200 bg-[#fffdf9] p-5 lg:hidden">
//           <div className="flex flex-col gap-2">

//             <Link
//               href="/events"
//               onClick={closeMenu}
//               className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#56616f] hover:bg-orange-50 hover:text-[#e46238]"
//             >
//               <CalendarDays size={19} />
//               Upcoming Events
//             </Link>

//             {isLoggedIn && (
//               <>
//                 {protectedLinks.map((link) => {
//                   const Icon = link.icon;

//                   return (
//                     <Link
//                       key={link.href}
//                       href={link.href}
//                       onClick={closeMenu}
//                       className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#56616f] hover:bg-orange-50 hover:text-[#e46238]"
//                     >
//                       <Icon size={18} />
//                       {link.label}
//                     </Link>
//                   );
//                 })}
//               </>
//             )}

//             <div className="my-2 border-t border-stone-200" />

//             <button
//               type="button"
//               onClick={() => setIsLoggedIn(!isLoggedIn)}
//               className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-500 hover:bg-red-50"
//             >
//               {isLoggedIn ? <LogOut size={18} /> : <LogIn size={18} />}
//               {isLoggedIn ? "Logout" : "Login"}
//             </button>
//           </div>
//         </div>
//       )}
//     </header>
//   );
// }

"use client";

import Link from "next/link";
import { useState } from "react";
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
  // UserRound,
  X,
} from "lucide-react";

const protectedLinks = [
  // { label: "User Account", href: "/profile", icon: UserRound },
  { label: "Create Event", href: "/events/create", icon: ShieldCheck },
  { label: "Manage Events", href: "/events/manage", icon: ShieldCheck },
  { label: "Joined Events", href: "/events/joined", icon: ShieldCheck },
];

export function Navbar() {
  const router = useRouter();

  // Get real authentication session from Better Auth
  const { data: session, isPending } = useSession();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [logoutError, setLogoutError] = useState("");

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
                    <Dog size={25} />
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
                    <Dog size={23} />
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
          </div>
        </div>
      )}
    </header>
  );
}
