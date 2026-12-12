"use client";

import { useTheme } from "next-themes";
import { useTranslations } from "next-intl";
import { useSyncExternalStore } from "react";
import type { ThemeMode } from "@/lib/types";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const t = useTranslations("theme");
  const mounted = useSyncExternalStore(() => () => undefined, () => true, () => false);
  const selected = mounted && (theme === "dark" || theme === "light" || theme === "system") ? theme : "system";
  return (
    <label className="control-label">
      <span className="sr-only">{t("select")}</span>
      <select aria-label={t("select")} value={selected} onChange={(event) => setTheme(event.target.value as ThemeMode)}>
        <option value="system">{t("system")}</option>
        <option value="light">{t("light")}</option>
        <option value="dark">{t("dark")}</option>
      </select>
    </label>
  );
}
