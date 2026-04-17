import { SurahGrid } from "@/components/surah-grid";
import { getAllSurahs } from "@/lib/quran-data";

export default function HomePage() {
  const surahs = getAllSurahs();

  return (
    <section className="space-y-6">
      <div className="glass-card rounded-[1.75rem] p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
          All Surahs
        </p>
        <h2 className="mt-2 text-4xl font-semibold text-stone-900">114 surahs in one place</h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-stone-600">
          Explore every surah with Arabic and English names, open any chapter instantly, and
          adjust the reading experience from the settings panel.
        </p>
      </div>

      <SurahGrid surahs={surahs} />
    </section>
  );
}
