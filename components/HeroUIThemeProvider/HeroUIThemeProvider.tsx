"use client";

import { HeroUIProvider } from "@heroui/system";
import { ThemeProvider } from "next-themes";

export default function HeroUIThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <HeroUIProvider>
      <ThemeProvider attribute="class" defaultTheme="dark">
        {children}
      </ThemeProvider>
    </HeroUIProvider>
  );
}
