"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "quran-app-settings";

const defaultSettings = {
  arabicFont: "naskh",
  arabicFontSize: 34,
  translationFontSize: 18
};

const fontMap = {
  naskh: "\"Noto Naskh Arabic\", \"Amiri\", serif",
  amiri: "\"Amiri\", \"Times New Roman\", serif"
};

const SettingsContext = createContext({
  settings: defaultSettings,
  updateSetting: () => {},
  fontOptions: []
});

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(defaultSettings);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);

    if (saved) {
      try {
        setSettings((current) => ({ ...current, ...JSON.parse(saved) }));
      } catch (_error) {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--arabic-font-family",
      fontMap[settings.arabicFont]
    );
    document.documentElement.style.setProperty(
      "--arabic-font-size",
      `${settings.arabicFontSize}px`
    );
    document.documentElement.style.setProperty(
      "--translation-font-size",
      `${settings.translationFontSize}px`
    );
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings]);

  const value = useMemo(
    () => ({
      settings,
      updateSetting(key, nextValue) {
        setSettings((current) => ({ ...current, [key]: nextValue }));
      },
      fontOptions: [
        { value: "naskh", label: "Noto Naskh Arabic" },
        { value: "amiri", label: "Amiri" }
      ]
    }),
    [settings]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  return useContext(SettingsContext);
}
