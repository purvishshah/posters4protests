import type { Metadata } from "next";
import JoinForm from "@/components/JoinForm";

export const metadata: Metadata = {
  title: "Join as a designer — Posters4Protests",
  description:
    "Join a community of volunteer designers turning ordinary people's protest ideas into free, print-ready posters.",
};

export default function JoinPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-16">
      <h1 className="font-display text-3xl sm:text-4xl">Join as a designer</h1>
      <p className="mt-4 text-lg text-zinc-700">
        Donate a little time to turn someone&apos;s idea into a poster
        they&apos;ll carry. No fixed commitment — pick up requests when you
        can.
      </p>
      <div className="mt-8">
        <JoinForm />
      </div>
    </div>
  );
}
