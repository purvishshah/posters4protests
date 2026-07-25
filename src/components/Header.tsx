import Link from "next/link";

const NAV_LINKS = [
  { href: "/gallery", label: "Gallery" },
  { href: "/submit", label: "Submit an idea" },
  { href: "/join", label: "Join as designer" },
  { href: "/about", label: "About" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-black bg-[#fdfbf5]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link
          href="/"
          className="font-display text-xl tracking-tight text-black sm:text-2xl"
        >
          Posters<span className="text-[#e0342c]">4</span>Protests
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-semibold uppercase tracking-wide sm:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-black/80 transition-colors hover:text-[#e0342c]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/submit"
          className="rounded-full bg-black px-4 py-2 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#e0342c] sm:hidden"
        >
          Submit
        </Link>
      </div>
      <div className="flex items-center gap-5 overflow-x-auto border-t border-black/10 px-5 py-2 text-xs font-semibold uppercase tracking-wide sm:hidden">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="whitespace-nowrap text-black/70 hover:text-[#e0342c]"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </header>
  );
}
