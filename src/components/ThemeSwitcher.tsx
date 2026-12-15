"use client";

import { useTheme, type Theme } from "./ThemeProvider";
import { THEMES } from "@/data/site";
import { Icon } from "./icons";

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  return (
    <div className="themebar" role="group" aria-label="Color theme">
      {THEMES.map((t) => (
        <button
          key={t.id}
          className={`tbtn${theme === t.id ? " on" : ""}`}
          aria-label={`${t.label} theme`}
          aria-pressed={theme === t.id}
          onClick={() => setTheme(t.id as Theme)}
          title={t.label}
        >
          <Icon name={t.icon} />
        </button>
      ))}
    </div>
  );
}
