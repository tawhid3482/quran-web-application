"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSettings } from "@/components/settings-provider";

function NavLink({ href, children }) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
        isActive
          ? "bg-stone-900 text-stone-50"
          : "bg-white/60 text-stone-700 hover:bg-white hover:text-stone-950"
      }`}
    >
      {children}
    </Link>
  );
}

export function SidebarSettings() {
  const { settings, updateSetting, fontOptions } = useSettings();

  return (
    <aside className="glass-card top-4 h-fit rounded-[2rem] p-5 shadow-[0_16px_48px_rgba(64,45,24,0.12)] lg:sticky lg:w-[320px]">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-stone-500">
          Quran Explorer
        </p>
        <h1 className="text-3xl font-semibold text-stone-900">Browse, read, and search ayahs</h1>
        <p className="text-sm leading-7 text-stone-600">
          Responsive Quran app with SSG pages, search by translation, and persistent reading
          settings.
        </p>
      </div>

      <nav className="mt-6 flex flex-wrap gap-2">
        <NavLink href="/">Surahs</NavLink>
        <NavLink href="/search">Search</NavLink>
      </nav>

      <div className="mt-8 space-y-5">
        <div>
          <label className="mb-2 block text-sm font-semibold text-stone-700">Arabic font</label>
          <select
            value={settings.arabicFont}
            onChange={(event) => updateSetting("arabicFont", event.target.value)}
            className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-stone-400"
          >
            {fontOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between text-sm font-semibold text-stone-700">
            <span>Arabic font size</span>
            <span>{settings.arabicFontSize}px</span>
          </div>
          <input
            type="range"
            min="26"
            max="52"
            value={settings.arabicFontSize}
            onChange={(event) => updateSetting("arabicFontSize", Number(event.target.value))}
            className="w-full accent-[var(--accent)]"
          />
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between text-sm font-semibold text-stone-700">
            <span>Translation font size</span>
            <span>{settings.translationFontSize}px</span>
          </div>
          <input
            type="range"
            min="14"
            max="26"
            value={settings.translationFontSize}
            onChange={(event) =>
              updateSetting("translationFontSize", Number(event.target.value))
            }
            className="w-full accent-[var(--accent)]"
          />
        </div>
      </div>
    </aside>
  );
}
