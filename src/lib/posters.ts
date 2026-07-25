import fs from "node:fs";
import path from "node:path";

export type Poster = {
  slug: string;
  title: string;
  quote: string;
  tags: string[];
  language: string;
  designer?: string;
  credit: boolean;
  date?: string;
  previewSrc: string;
  downloadSrc: string;
  downloadLabel: string;
};

const POSTERS_DIR = path.join(process.cwd(), "public", "posters");

type Meta = {
  title?: string;
  quote?: string;
  tags?: string[];
  language?: string;
  designer?: string;
  credit?: boolean;
  date?: string;
};

function findFile(dir: string, prefix: string): string | null {
  const files = fs.readdirSync(dir);
  const match = files.find((f) => f.toLowerCase().startsWith(prefix));
  return match ?? null;
}

/**
 * Reads public/posters/<slug>/{meta.json, preview.*, print.*} at build/render
 * time. Adding a new poster folder + pushing to git is what "syncs" the
 * gallery — no database or admin UI involved.
 */
export function getAllPosters(): Poster[] {
  if (!fs.existsSync(POSTERS_DIR)) return [];

  const slugs = fs
    .readdirSync(POSTERS_DIR)
    .filter((f) => fs.statSync(path.join(POSTERS_DIR, f)).isDirectory());

  const posters: Poster[] = [];

  for (const slug of slugs) {
    const dir = path.join(POSTERS_DIR, slug);
    const metaPath = path.join(dir, "meta.json");
    if (!fs.existsSync(metaPath)) continue;

    let meta: Meta;
    try {
      meta = JSON.parse(fs.readFileSync(metaPath, "utf-8"));
    } catch {
      continue;
    }

    const previewFile = findFile(dir, "preview");
    const printFile = findFile(dir, "print");
    const downloadFile = printFile ?? previewFile;
    if (!previewFile || !downloadFile) continue;

    posters.push({
      slug,
      title: meta.title ?? slug,
      quote: meta.quote ?? "",
      tags: meta.tags ?? [],
      language: meta.language ?? "English",
      designer: meta.designer,
      credit: meta.credit ?? false,
      date: meta.date,
      previewSrc: `/posters/${slug}/${previewFile}`,
      downloadSrc: `/posters/${slug}/${downloadFile}`,
      downloadLabel: printFile
        ? "Download print-ready A3"
        : "Download poster",
    });
  }

  return posters.sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
}

export function getAllTags(posters: Poster[]): string[] {
  const tags = new Set<string>();
  posters.forEach((p) => p.tags.forEach((t) => tags.add(t)));
  return Array.from(tags).sort();
}

export function getAllLanguages(posters: Poster[]): string[] {
  const languages = new Set<string>();
  posters.forEach((p) => languages.add(p.language));
  return Array.from(languages).sort();
}
