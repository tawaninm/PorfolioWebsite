"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

// next-themes adds its own inline script, which sets the theme class before first paint.
// <html> has suppressHydrationWarning for that class.
export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      {children}
    </NextThemesProvider>
  );
}
