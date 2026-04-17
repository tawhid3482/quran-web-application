import cors from "cors";
import express from "express";
import { loadQuranData } from "./loadQuranData.js";

const app = express();
const port = Number(process.env.PORT || 4000);

app.use(cors());
app.use(express.json());

function getData() {
  return loadQuranData();
}

app.get("/health", (_request, response) => {
  response.json({ ok: true });
});

app.get("/api/surahs", (_request, response) => {
  const data = getData();
  const surahs = data.chapters.map((chapter) => ({
    id: chapter.id,
    nameArabic: chapter.nameArabic,
    nameEnglish: chapter.nameEnglish,
    nameTranslation: chapter.nameTranslation,
    revelationPlace: chapter.revelationPlace,
    versesCount: chapter.versesCount
  }));

  response.json({ surahs });
});

app.get("/api/surahs/:id", (request, response) => {
  const surahId = Number(request.params.id);
  const data = getData();
  const surah = data.chapters.find((chapter) => chapter.id === surahId);

  if (!surah) {
    response.status(404).json({ message: "Surah not found" });
    return;
  }

  response.json({ surah });
});

app.get("/api/search", (request, response) => {
  const query = String(request.query.q || "").trim().toLowerCase();
  const limit = Math.min(Number(request.query.limit || 50), 100);

  if (!query) {
    response.json({ results: [] });
    return;
  }

  const data = getData();
  const results = data.searchIndex
    .filter((verse) => verse.translation.toLowerCase().includes(query))
    .slice(0, limit);

  response.json({ results });
});

app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
