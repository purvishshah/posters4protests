import type { Metadata } from "next";
import GalleryClient from "@/components/GalleryClient";
import { getAllLanguages, getAllPosters, getAllTags } from "@/lib/posters";

export const metadata: Metadata = {
  title: "Gallery — Posters4Protests",
  description:
    "Browse every free, print-ready A3 poster made by the Posters4Protests designer community.",
};

export default function GalleryPage() {
  const posters = getAllPosters();
  const tags = getAllTags(posters);
  const languages = getAllLanguages(posters);

  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <h1 className="font-display text-3xl sm:text-4xl">Poster gallery</h1>
      <p className="mt-4 max-w-2xl text-lg text-zinc-700">
        Every poster here is free to download and print. Search by topic or
        language, or browse everything the community has made so far.
      </p>
      <div className="mt-8">
        <GalleryClient posters={posters} tags={tags} languages={languages} />
      </div>
    </div>
  );
}
