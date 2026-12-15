// Phone Charger sponsor entry for the contributed meta bounty.
// The house reads BOUNTY.json itself; this program only copies it to /output.
// Sponsor: Your Phone Charger at 1%: One Line, live 15 Dec 2026.
import { copyFileSync, mkdirSync } from "node:fs";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL("./BOUNTY.json", import.meta.url), `${outDir}/BOUNTY.json`);
console.log("BOUNTY.json copied to /output");
