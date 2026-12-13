"use client";

import { useTheme } from "next-themes";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { useIsClient } from "@/lib/use-is-client";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const mounted = useIsClient();
  const resolvedTheme: "light" | "dark" =
    !mounted || theme !== "light" ? "dark" : "light";

  return (
    <AnimatedThemeToggler
      theme={resolvedTheme}
      onThemeChange={(nextTheme) => setTheme(nextTheme)}
      aria-label="Toggle theme"
      suppressHydrationWarning
      className={cn(
        "relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground [&_svg]:size-[18px]",
        className,
      )}
    />
  );
}
