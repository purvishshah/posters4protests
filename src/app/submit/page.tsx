import type { Metadata } from "next";
import SubmitForm from "@/components/SubmitForm";

export const metadata: Metadata = {
  title: "Submit an idea — Posters4Protests",
  description:
    "Share your protest quote or idea and a volunteer designer will turn it into a free, print-ready A3 poster.",
};

export default function SubmitPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-16">
      <h1 className="font-display text-3xl sm:text-4xl">Submit your idea</h1>
      <p className="mt-4 text-lg text-zinc-700">
        Tell us what you want your poster to say. A volunteer designer will
        pick it up and send you back a free, print-ready A3 file.
      </p>
      <div className="mt-8">
        <SubmitForm />
      </div>
    </div>
  );
}
