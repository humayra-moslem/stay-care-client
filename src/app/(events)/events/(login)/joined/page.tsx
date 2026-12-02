import { JoinedEvent } from "@/types/JoinedEvent";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { CalendarDays, CheckCircle2, Mail, UserRound } from "lucide-react";

import { auth } from "@/lib/auth";

export default async function JoinedEventsPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session?.user) {
    redirect("/sign-in?callbackUrl=/events/joined");
  }

  // const response = await fetch(
  //   `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/events/joined`,
  //   {
  //     cache: "no-store",
  //   },
  // );

  // if (!response.ok) {
  //   throw new Error("Failed to fetch joined events");
  // }

  // const joinedEvents: JoinedEvent[] = await response.json();
//  const response = await fetch(
//   `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/events/joined?email=${encodeURIComponent(session.user.email)}`,
//   {
//     cache: "no-store",
//   },
// );
const response = await fetch(
  `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/events/joined?email=${encodeURIComponent(session.user.email)}`,
  {
    cache: "no-store",
  },
);

if (!response.ok) {
  const errorText = await response.text();

  console.log("Status:", response.status);
  console.log("API Error:", errorText);

  throw new Error("Failed to fetch joined events");
}

const joinedEvents: JoinedEvent[] = await response.json();

  return (
    <main className="mx-auto max-w-7xl px-5 py-10 sm:py-12">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#f27d52]">
          Your community schedule
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[#293241] sm:text-4xl">
          My Joined Events
        </h1>
        <p className="mt-3 text-[#687382]">
          Keep track of the events you are joining with StayCare.
        </p>
      </div>

      {joinedEvents.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-12 text-center">
          <CalendarDays className="mx-auto size-10 text-[#f27d52]" aria-hidden="true" />
          <h2 className="mt-4 text-xl font-semibold text-[#293241]">
            No joined events yet
          </h2>
          <p className="mt-2 text-[#687382]">
            Browse upcoming events and find a cause you care about.
          </p>
          <Link
            href="/events"
            className="mt-6 inline-flex rounded-xl bg-[#f27d52] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#e46238]"
          >
            Browse events
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {joinedEvents.map((event) => (
            <div
              key={event._id}
              className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  Joined
                </span>
                <CheckCircle2 className="size-5 shrink-0 text-emerald-600" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-xl font-bold text-[#293241]">
                {event.eventTitle}
              </h2>
              <div className="mt-5 space-y-3 border-t border-stone-100 pt-4 text-sm text-[#687382]">
                <p className="flex items-center gap-2">
                  <UserRound className="size-4 text-[#f27d52]" aria-hidden="true" />
                  {event.userName}
                </p>
                <p className="flex items-center gap-2 truncate">
                  <Mail className="size-4 text-[#f27d52]" aria-hidden="true" />
                  {event.userEmail}
                </p>
                <p className="flex items-center gap-2">
                  <CalendarDays className="size-4 text-[#f27d52]" aria-hidden="true" />
                  Joined on {new Date(event.joinedAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
