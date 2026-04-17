import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const outputPath = path.join(rootDir, "data", "quran.json");
const frontendOutputPath = path.join(rootDir, "frontend", "data", "quran.json");

const textBaseUrl = "https://cdn.jsdelivr.net/npm/quran-json@3.1.2/dist/chapters";
const translationBaseUrl = "https://cdn.jsdelivr.net/npm/quran-json@3.1.2/dist/chapters/en";

async function fetchJson(url) {
  const response = await fetch(url, {
    headers: {
      "user-agent": "max-code-quran-app"
    }
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status}`);
  }

  const buffer = await response.arrayBuffer();
  const text = new TextDecoder("utf-8").decode(buffer);
  return JSON.parse(text);
}

function normalizeChapter(arabicChapter, translatedChapter) {
  const verses = arabicChapter.verses.map((verse, index) => ({
    id: verse.id,
    verseKey: `${arabicChapter.id}:${verse.id}`,
    arabic: verse.text,
    translation: translatedChapter.verses[index]?.translation ?? "",
    transliteration: translatedChapter.verses[index]?.transliteration ?? ""
  }));

  return {
    id: arabicChapter.id,
    nameArabic: arabicChapter.name,
    nameEnglish: arabicChapter.transliteration,
    nameTranslation: translatedChapter.translation,
    revelationPlace: arabicChapter.type,
    versesCount: arabicChapter.total_verses,
    verses
  };
}

async function main() {
  const chapters = [];

  try {
    for (let chapterNumber = 1; chapterNumber <= 114; chapterNumber += 1) {
      const [arabicChapter, translatedChapter] = await Promise.all([
        fetchJson(`${textBaseUrl}/${chapterNumber}.json`),
        fetchJson(`${translationBaseUrl}/${chapterNumber}.json`)
      ]);

      chapters.push(normalizeChapter(arabicChapter, translatedChapter));
    }

    const searchIndex = chapters.flatMap((chapter) =>
      chapter.verses.map((verse) => ({
        surahId: chapter.id,
        surahNameArabic: chapter.nameArabic,
        surahNameEnglish: chapter.nameEnglish,
        ayah: verse.id,
        verseKey: verse.verseKey,
        arabic: verse.arabic,
        translation: verse.translation
      }))
    );

    const data = {
      source: {
        arabic: "https://github.com/risan/quran-json",
        translation: "https://github.com/risan/quran-json",
        fetchedAt: new Date().toISOString()
      },
      chapters,
      searchIndex
    };

    const fileContents = `${JSON.stringify(data, null, 2)}\n`;

    await mkdir(path.dirname(outputPath), { recursive: true });
    await mkdir(path.dirname(frontendOutputPath), { recursive: true });
    await writeFile(outputPath, fileContents, "utf8");
    await writeFile(frontendOutputPath, fileContents, "utf8");
    console.log(`Saved Quran data to ${outputPath}`);
    console.log(`Copied Quran data to ${frontendOutputPath}`);
  } catch (error) {
    await access(outputPath);
    await mkdir(path.dirname(frontendOutputPath), { recursive: true });
    const existingData = await readFile(outputPath, "utf8");
    await writeFile(frontendOutputPath, existingData, "utf8");
    console.warn("Network fetch failed, reused existing local Quran data.");
    console.warn(error instanceof Error ? error.message : String(error));
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
