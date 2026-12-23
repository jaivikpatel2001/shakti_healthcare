"use client";

import { Moon, Sun } from "lucide-react";
import { setTheme } from "@/lib/theme";

/** The theme lives on <html data-theme>, so there is no React state to hydrate. */
export const ThemeToggle = () => (
  <button
    type="button"
    onClick={() => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark")}
    aria-label="Switch between light and dark theme"
    className="grid size-11 place-items-center rounded-full hover:text-action"
  >
    <Moon className="size-5 dark:hidden" aria-hidden />
    <Sun className="hidden size-5 dark:block" aria-hidden />
  </button>
);
