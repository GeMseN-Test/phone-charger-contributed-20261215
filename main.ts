// Phone Charger sponsor entry for the contributed meta bounty.
// The house reads BOUNTY.json itself; this program only copies it to /output.
import { copyFileSync, mkdirSync } from "node:fs";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL("./BOUNTY.json", import.meta.url), `${outDir}/BOUNTY.json`);
console.log("BOUNTY.json copied to /output");
