import Link from "next/link";

export function SurahGrid({ surahs }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {surahs.map((surah) => (
        <Link
          key={surah.id}
          href={`/surah/${surah.id}`}
          className="group glass-card rounded-[1.75rem] p-5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(64,45,24,0.14)]"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-stone-500">
                Surah {surah.id}
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-stone-900">
                {surah.nameEnglish}
              </h2>
              <p className="mt-2 text-sm text-stone-600">{surah.nameTranslation}</p>
            </div>
            <div className="rounded-full bg-stone-900 px-3 py-1 text-xs font-semibold text-white">
              {surah.versesCount}
            </div>
          </div>

          <p className="arabic-text mt-6 text-right text-[color:var(--accent-strong)]">
            {surah.nameArabic}
          </p>

          <div className="mt-6 flex items-center justify-between text-sm text-stone-500">
            <span className="capitalize">{surah.revelationPlace}</span>
            <span className="font-semibold text-[var(--accent-strong)] transition group-hover:translate-x-1">
              Open surah
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
