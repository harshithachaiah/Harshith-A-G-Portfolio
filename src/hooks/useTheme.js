import { useCallback, useEffect, useState } from "react";

const KEY = "portfolio-theme";

function readInitial() {
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "light" || attr === "dark") return attr;
  try {
    const stored = localStorage.getItem(KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch (e) {
    /* storage unavailable */
  }
  return "dark";
}

/** Dark is the default theme. A saved choice always wins. */
export default function useTheme() {
  const [theme, setTheme] = useState(readInitial);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#07080b" : "#f7f8fb");
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme((t) => {
      const next = t === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(KEY, next);
      } catch (e) {
        /* ignore */
      }
      return next;
    });
  }, []);

  return [theme, toggle];
}
