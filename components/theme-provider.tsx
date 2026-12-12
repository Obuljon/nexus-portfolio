"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ReactNode } from "react";

/**
 * next-themes injects an inline script that applies the stored theme before first paint.
 * It must execute in the server-rendered HTML, but React 19 warns when a client render
 * creates an executable <script>. Rendering it as a non-executable data block on the
 * client silences that warning without changing the no-flash behaviour; next-themes
 * already sets suppressHydrationWarning on the tag, so the differing `type` is safe.
 */
const themeScriptProps = typeof window === "undefined" ? undefined : { type: "application/json" };

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider attribute="data-theme" defaultTheme="system" enableSystem themes={["dark", "light", "system"]} storageKey="nexus-theme" disableTransitionOnChange scriptProps={themeScriptProps}>
      {children}
    </NextThemesProvider>
  );
}
