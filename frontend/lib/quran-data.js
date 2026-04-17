import quranData from "../data/quran.json";

export function getAllSurahs() {
  return quranData.chapters;
}

export function getSurahById(id) {
  return quranData.chapters.find((chapter) => chapter.id === Number(id));
}

export function searchAyahs(query) {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return [];
  }

  return quranData.searchIndex.filter((verse) =>
    verse.translation.toLowerCase().includes(normalizedQuery)
  );
}
