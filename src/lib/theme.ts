export type Theme = "light" | "dark" | "auto";

/** Colour of the browser's own bar around the page. The script in layout.tsx uses the same two. */
export const BAR = { light: "#faf9f6", dark: "#0a1c2d" };

/** `auto` follows the phone or computer. New visitors start with light. */
export function setTheme(theme: Theme) {
  const shown = theme === "auto" ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : theme;
  document.documentElement.dataset.theme = shown;
  document.querySelector("meta[name=theme-color]")?.setAttribute("content", BAR[shown]);
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Storage can be blocked; the theme still changes for this visit.
  }
}

export function readTheme(): Theme {
  try {
    return (localStorage.getItem("theme") as Theme | null) ?? "light";
  } catch {
    return "light";
  }
}
