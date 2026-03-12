import { useEffect, useState } from "react";

type Theme = "dark" | "light";
type AccentColor = "blue" | "green" | "orange";

const ACCENT_COLORS = {
  blue: "217 91% 60%",   // Electric Blue
  green: "152 69% 51%",  // Emerald Green
  orange: "24 95% 53%",  // Sunset Orange
};

export function useTheme() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [accent, setAccent] = useState<AccentColor>("blue");

  useEffect(() => {
    // Initialize from localStorage
    const savedTheme = localStorage.getItem("portfolio-theme") as Theme;
    const savedAccent = localStorage.getItem("portfolio-accent") as AccentColor;
    
    if (savedTheme) setTheme(savedTheme);
    if (savedAccent) setAccent(savedAccent);
  }, []);

  useEffect(() => {
    // Apply Theme
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    // Apply Accent Color
    const root = window.document.documentElement;
    root.style.setProperty("--primary", ACCENT_COLORS[accent]);
    root.style.setProperty("--ring", ACCENT_COLORS[accent]);
    root.style.setProperty("--accent", ACCENT_COLORS[accent]);
    localStorage.setItem("portfolio-accent", accent);
  }, [accent]);

  return { theme, setTheme, accent, setAccent };
}
