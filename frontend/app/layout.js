import "./globals.css";
import { SettingsProvider } from "@/components/settings-provider";
import { SidebarSettings } from "@/components/sidebar-settings";

export const metadata = {
  title: "Quran Explorer",
  description: "Responsive Quran app with surah browsing, ayah translations, and search."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SettingsProvider>
          <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.15),_transparent_35%),linear-gradient(180deg,_#f8f4ea_0%,_#f2ecdc_45%,_#e6dcc5_100%)] text-stone-900">
            <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-4 lg:flex-row lg:px-6">
              <SidebarSettings />
              <main className="flex-1 rounded-[2rem] border border-white/60 bg-white/80 p-4 shadow-[0_24px_80px_rgba(64,45,24,0.12)] backdrop-blur md:p-6">
                {children}
              </main>
            </div>
          </div>
        </SettingsProvider>
      </body>
    </html>
  );
}
