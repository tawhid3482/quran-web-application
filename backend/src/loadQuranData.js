import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.resolve(__dirname, "../../data/quran.json");

export function loadQuranData() {
  const file = readFileSync(dataPath, "utf8");
  return JSON.parse(file);
}

