"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

import { toast } from "@/components/ui/toast";

export default function JoinEventButton({ eventId }: { eventId: string }) {
  const router = useRouter();
  const [isJoining, setIsJoining] = useState(false);
  const [hasJoined, setHasJoined] = useState(false);

  async function handleSubmit() {
    if (isJoining || hasJoined) return;

    setIsJoining(true);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/events/join`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ eventId }),
        },
      );

      if (!response.ok) throw new Error("Unable to join this event");

      setHasJoined(true);
      toast.add({
        title: "You’re in!",
        description: "You have joined this event successfully.",
        type: "success",
      });
      router.push("/events/joined");
    } catch {
      toast.add({
        title: "Couldn’t join the event",
        description: "Please try again in a moment.",
        type: "error",
      });
    } finally {
      setIsJoining(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleSubmit}
      disabled={isJoining || hasJoined}
      className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#f27d52] px-5 text-sm font-semibold text-white shadow-sm shadow-orange-200 transition hover:bg-[#e46238] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f27d52] disabled:cursor-not-allowed disabled:bg-emerald-600"
    >
      {isJoining ? (
        <>
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          Joining...
        </>
      ) : hasJoined ? (
        <>
          <CheckCircle2 className="size-4" aria-hidden="true" />
          Joined event
        </>
      ) : (
        "Join event"
      )}
    </button>
  );
}
