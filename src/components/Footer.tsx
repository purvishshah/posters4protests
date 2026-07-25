import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t-2 border-black bg-black text-[#fdfbf5]">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
          <div className="max-w-sm">
            <p className="font-display text-lg">Posters4Protests</p>
            <p className="mt-2 text-sm text-white/70">
              A community of volunteer designers turning ordinary people&apos;s
              ideas into free, print-ready A3 protest posters — for any
              peaceful cause, anywhere in India.
            </p>
          </div>
          <div className="flex gap-10 text-sm">
            <div className="flex flex-col gap-2">
              <span className="font-semibold uppercase tracking-wide text-white/50">
                Explore
              </span>
              <Link href="/gallery" className="text-white/80 hover:text-white">
                Gallery
              </Link>
              <Link href="/about" className="text-white/80 hover:text-white">
                About
              </Link>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-semibold uppercase tracking-wide text-white/50">
                Get involved
              </span>
              <Link href="/submit" className="text-white/80 hover:text-white">
                Submit an idea
              </Link>
              <Link href="/join" className="text-white/80 hover:text-white">
                Join as designer
              </Link>
            </div>
          </div>
        </div>
        <p className="mt-8 border-t border-white/10 pt-6 text-xs text-white/50">
          Posters4Protests does not endorse any specific political party or
          cause. Posters shared here are for peaceful, lawful protest only.
          All designs are free to print and carry for non-commercial use.
        </p>
      </div>
    </footer>
  );
}
