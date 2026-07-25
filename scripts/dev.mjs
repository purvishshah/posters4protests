// Local dev launcher used only by the Claude Code browser preview
// (.claude/launch.json), which spawns processes without a reliable inherited
// cwd. `next dev` doesn't chdir for its [directory] argument, so anything
// reading process.cwd() (like our content/posters loader) would resolve
// against the wrong path. Chdir explicitly before requiring Next's CLI.
import { fileURLToPath } from "node:url";
import path from "node:path";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
process.chdir(projectRoot);

process.argv = [process.argv[0], process.argv[1], "dev", "--webpack", "-p", "3411"];

await import("next/dist/bin/next");
