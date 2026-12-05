"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "dark" | "light";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const saved = localStorage.getItem("ur-theme") as Theme | null;
    const initial: Theme = saved === "light" ? "light" : "dark";
    setTheme(initial);
    document.documentElement.classList.toggle("light", initial === "light");
  }, []);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("ur-theme", next);
    document.documentElement.classList.toggle("light", next === "light");
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      className="inline-flex items-center justify-center rounded-xl border border-[#E8A87C]/25 bg-[#181D3D]/80 p-2.5 text-[#F8F5F1] transition-colors hover:border-[#E8A87C]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A87C]"
    >
      {theme === "dark" ? (
        <Sun className="h-4 w-4 text-[#E8A87C]" />
      ) : (
        <Moon className="h-4 w-4 text-[#B85D32]" />
      )}
    </button>
  );
}
