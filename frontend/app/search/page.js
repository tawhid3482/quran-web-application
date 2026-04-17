import { SearchClient } from "@/components/search-client";
import quranData from "@/data/quran.json";

export const metadata = {
  title: "Search Ayahs | Quran Explorer"
};

export default function SearchPage() {
  return <SearchClient searchIndex={quranData.searchIndex} />;
}
