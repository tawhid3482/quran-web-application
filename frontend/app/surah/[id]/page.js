import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllSurahs, getSurahById } from "@/lib/quran-data";

export async function generateStaticParams() {
  return getAllSurahs().map((surah) => ({
    id: String(surah.id)
  }));
}

export function generateMetadata({ params }) {
  const surah = getSurahById(params.id);

  if (!surah) {
    return {
      title: "Surah Not Found | Quran Explorer"
    };
  }

  return {
    title: `${surah.nameEnglish} | Quran Explorer`
  };
}

export default function SurahDetailsPage({ params }) {
  const surah = getSurahById(params.id);

  if (!surah) {
    notFound();
  }

  return (
    <section className="space-y-6">
      <div className="glass-card rounded-[1.75rem] p-6">
        <Link
          href="/"
          className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-stone-700"
        >
          Back to Surahs
        </Link>

        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
              Surah {surah.id}
            </p>
            <h1 className="mt-2 text-4xl font-semibold text-stone-900">{surah.nameEnglish}</h1>
            <p className="mt-3 text-sm leading-7 text-stone-600">{surah.nameTranslation}</p>
          </div>
          <div className="text-right">
            <p className="arabic-text text-[color:var(--accent-strong)]">{surah.nameArabic}</p>
            <p className="mt-2 text-sm capitalize text-stone-500">
              {surah.revelationPlace} • {surah.versesCount} ayahs
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {surah.verses.map((verse) => (
          <article
            key={verse.verseKey}
            id={`ayah-${verse.id}`}
            className="glass-card rounded-[1.5rem] p-5"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="rounded-full bg-stone-900 px-3 py-1 text-xs font-semibold text-white">
                {verse.verseKey}
              </div>
              <div className="text-xs uppercase tracking-[0.25em] text-stone-500">
                Ayah {verse.id}
              </div>
            </div>

            <p className="arabic-text mt-5 text-right text-[color:var(--accent-strong)]">
              {verse.arabic}
            </p>

            <p className="translation-text mt-5 text-stone-700">{verse.translation}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
