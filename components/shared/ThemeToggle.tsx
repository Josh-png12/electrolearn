"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="w-8 h-8 rounded-full bg-[var(--surface-2)] animate-pulse" />;

  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative flex items-center w-14 h-7 rounded-full border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
      style={{
        backgroundColor: isDark ? "rgba(0,212,170,0.1)" : "rgba(0,0,0,0.05)",
        borderColor: isDark ? "rgba(0,212,170,0.3)" : "rgba(0,0,0,0.1)",
      }}
      aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
    >
      {/* Track icons */}
      <Sun className="absolute left-1.5 w-3.5 h-3.5 transition-opacity duration-200" style={{ color: "var(--accent-amber)", opacity: isDark ? 0.3 : 1 }} />
      <Moon className="absolute right-1.5 w-3.5 h-3.5 transition-opacity duration-200" style={{ color: "var(--primary)", opacity: isDark ? 1 : 0.3 }} />

      {/* Thumb */}
      <span
        className="absolute top-0.5 w-6 h-6 rounded-full shadow-sm transition-all duration-300 flex items-center justify-center"
        style={{
          left: isDark ? "calc(100% - 26px)" : "2px",
          backgroundColor: isDark ? "var(--primary)" : "var(--accent-amber)",
        }}
      />
    </button>
  );
}
