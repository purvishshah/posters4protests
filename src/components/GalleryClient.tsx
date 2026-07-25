"use client";

import { useMemo, useState } from "react";
import PosterCard from "@/components/PosterCard";
import type { Poster } from "@/lib/posters";

export default function GalleryClient({
  posters,
  tags,
  languages,
}: {
  posters: Poster[];
  tags: string[];
  languages: string[];
}) {
  const [activeTag, setActiveTag] = useState<string>("all");
  const [activeLanguage, setActiveLanguage] = useState<string>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posters.filter((p) => {
      if (activeTag !== "all" && !p.tags.includes(activeTag)) return false;
      if (activeLanguage !== "all" && p.language !== activeLanguage) return false;
      if (q && !`${p.title} ${p.quote}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [posters, activeTag, activeLanguage, query]);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search posters…"
          className="w-full max-w-sm rounded-md border-2 border-black bg-white px-3 py-2 text-sm outline-none focus:border-[#e0342c]"
        />
        <div className="flex flex-wrap gap-2">
          <select
            value={activeLanguage}
            onChange={(e) => setActiveLanguage(e.target.value)}
            className="rounded-md border-2 border-black bg-white px-3 py-2 text-sm"
          >
            <option value="all">All languages</option>
            {languages.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={() => setActiveTag("all")}
          className={`rounded-full border-2 border-black px-3 py-1 text-xs font-bold uppercase tracking-wide ${
            activeTag === "all" ? "bg-black text-white" : "bg-white text-black"
          }`}
        >
          All topics
        </button>
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`rounded-full border-2 border-black px-3 py-1 text-xs font-bold uppercase tracking-wide ${
              activeTag === tag ? "bg-black text-white" : "bg-white text-black"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((poster) => (
            <PosterCard key={poster.slug} poster={poster} />
          ))}
        </div>
      ) : (
        <p className="mt-10 text-zinc-600">No posters match those filters.</p>
      )}
    </div>
  );
}
