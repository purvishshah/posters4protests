import Link from "next/link";
import PosterCard from "@/components/PosterCard";
import { getAllPosters } from "@/lib/posters";

const STEPS = [
  {
    step: "01",
    title: "Share your idea",
    body: "Got a slogan, a quote, or a cause you want on a poster? Tell us in two minutes — no design skills needed.",
  },
  {
    step: "02",
    title: "A designer picks it up",
    body: "One of our volunteer designers claims your idea and turns it into a striking A3 poster, free of charge.",
  },
  {
    step: "03",
    title: "Print it, carry it",
    body: "You get a print-ready file by email — take it to any print shop, or your local one, and carry it to your protest.",
  },
];

export default function Home() {
  const posters = getAllPosters().slice(0, 8);

  return (
    <div>
      <section className="border-b-2 border-black bg-[#fdfbf5] px-5 py-20 sm:py-28">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6">
          <span className="rounded-full border-2 border-black px-3 py-1 text-xs font-bold uppercase tracking-wide">
            By volunteers, for anyone with a cause
          </span>
          <h1 className="font-display max-w-3xl text-4xl leading-[1.1] sm:text-6xl">
            Your idea.
            <br />
            <span className="text-[#e0342c]">Their design.</span>
            <br />
            A poster worth carrying.
          </h1>
          <p className="max-w-xl text-lg text-zinc-700">
            Posters4Protests connects everyday people with an idea to a
            community of non-profit designers across India. Submit a quote or
            a cause — a designer will send you back a free, high-quality,
            print-ready A3 poster.
          </p>
          <div className="mt-2 flex flex-wrap gap-4">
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
      </section>

      <section className="border-b-2 border-black bg-white px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-2xl sm:text-3xl">How it works</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.step}>
                <span className="font-display text-3xl text-[#e0342c]">
                  {s.step}
                </span>
                <h3 className="mt-2 font-display text-lg">{s.title}</h3>
                <p className="mt-2 text-sm text-zinc-600">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-2xl sm:text-3xl">
              Posters from the community
            </h2>
            <Link
              href="/gallery"
              className="text-sm font-bold uppercase tracking-wide text-black hover:text-[#e0342c]"
            >
              View full gallery →
            </Link>
          </div>

          {posters.length > 0 ? (
            <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
              {posters.map((poster) => (
                <PosterCard key={poster.slug} poster={poster} />
              ))}
            </div>
          ) : (
            <p className="mt-8 text-zinc-600">
              No posters yet — add one to{" "}
              <code className="rounded bg-zinc-100 px-1.5 py-0.5">
                public/posters/
              </code>{" "}
              to see it here.
            </p>
          )}
        </div>
      </section>

      <section className="border-t-2 border-black bg-black px-5 py-16 text-[#fdfbf5]">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-4">
          <h2 className="font-display text-2xl sm:text-3xl">
            Have a design skill? Put it to use.
          </h2>
          <p className="max-w-xl text-white/70">
            Join a growing community of designers across India donating a few
            hours to turn ordinary people&apos;s ideas into posters worth
            carrying.
          </p>
          <Link
            href="/join"
            className="mt-2 rounded-full bg-[#e0342c] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-white hover:text-black"
          >
            Join as a designer
          </Link>
        </div>
      </section>
    </div>
  );
}
