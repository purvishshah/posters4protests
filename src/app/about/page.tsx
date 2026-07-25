import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — Posters4Protests",
  description:
    "Why Posters4Protests exists and how a community of volunteer designers helps ordinary people protest with better posters.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-display text-3xl sm:text-4xl">
        Every protest deserves a good poster.
      </h1>
      <div className="mt-6 space-y-5 text-lg text-zinc-700">
        <p>
          Not everyone who shows up to protest knows how to design a poster —
          but everyone has something to say. Posters4Protests exists to close
          that gap: a common person brings the idea, a volunteer designer
          brings the craft, and together they make something worth carrying.
        </p>
        <p>
          We&apos;re a community, not a company. Every poster is designed for
          free by a volunteer, and every poster is free for anyone to print
          and carry. We don&apos;t charge submitters, we don&apos;t pay
          designers, and we don&apos;t take a side — we just help people say
          what they came to say, clearly and well.
        </p>
        <p>
          Posters4Protests does not endorse any particular political party or
          cause. We only ask that submissions be for peaceful, lawful protest,
          and that they don&apos;t promote hate or violence.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href="/submit"
          className="rounded-full bg-black px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#e0342c]"
        >
          Submit an idea
        </Link>
        <Link
          href="/join"
          className="rounded-full border-2 border-black px-6 py-3 text-sm font-bold uppercase tracking-wide text-black transition-colors hover:bg-black hover:text-white"
        >
          Join as designer
        </Link>
      </div>
    </div>
  );
}
