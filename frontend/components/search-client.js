"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export function SearchClient({ searchIndex }) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return [];
    }

    return searchIndex
      .filter((verse) => verse.translation.toLowerCase().includes(normalizedQuery))
      .slice(0, 80);
  }, [query, searchIndex]);

  return (
    <section className="space-y-6">
      <div className="glass-card rounded-[1.75rem] p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
          Search Ayahs
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-stone-900">
          Find ayahs by translation text
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-stone-600">
          Type any English word or phrase to search matching ayahs across the Quran.
        </p>

        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search in translation, for example mercy"
          className="mt-5 w-full rounded-[1.25rem] border border-stone-200 bg-white px-5 py-4 text-base outline-none transition focus:border-stone-400"
        />
      </div>

      <div className="space-y-4">
        {query && results.length === 0 ? (
          <div className="glass-card rounded-[1.5rem] p-5 text-sm text-stone-600">
            No ayah matched your search.
          </div>
        ) : null}

        {results.map((verse) => (
          <article key={verse.verseKey} className="glass-card rounded-[1.5rem] p-5">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-stone-500">
              <span>{verse.verseKey}</span>
              <span>{verse.surahNameEnglish}</span>
            </div>
            <p className="arabic-text mt-4 text-right text-[color:var(--accent-strong)]">
              {verse.arabic}
            </p>
            <p className="translation-text mt-4 text-stone-700">{verse.translation}</p>
            <Link
              href={`/surah/${verse.surahId}#ayah-${verse.ayah}`}
              className="mt-4 inline-flex rounded-full bg-stone-900 px-4 py-2 text-sm font-semibold text-white"
            >
              Go to ayah
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
