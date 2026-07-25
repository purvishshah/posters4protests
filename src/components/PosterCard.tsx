import type { Poster } from "@/lib/posters";

export default function PosterCard({ poster }: { poster: Poster }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-lg border-2 border-black bg-white shadow-[4px_4px_0_0_#000] transition-transform hover:-translate-y-1">
      <div className="relative aspect-[210/297] w-full overflow-hidden border-b-2 border-black bg-zinc-100">
        {/* eslint-disable-next-line @next/next/no-img-element -- poster
            folder content is arbitrary designer-uploaded JPG/PNG/SVG, not a
            fixed set next/image can optimize ahead of time */}
        <img
          src={poster.previewSrc}
          alt={poster.title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex flex-wrap gap-1.5">
          {poster.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-zinc-600"
            >
              {tag}
            </span>
          ))}
        </div>
        <h3 className="font-display text-base leading-tight text-black">
          {poster.title}
        </h3>
        <p className="line-clamp-2 text-sm text-zinc-600">{poster.quote}</p>
        <div className="mt-auto flex items-center justify-between pt-2 text-xs text-zinc-500">
          <span>{poster.language}</span>
          {poster.credit && poster.designer ? (
            <span>by {poster.designer}</span>
          ) : null}
        </div>
        <a
          href={poster.downloadSrc}
          download
          className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-black px-4 py-2 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#e0342c]"
        >
          {poster.downloadLabel}
        </a>
      </div>
    </div>
  );
}
