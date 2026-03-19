import {useEffect, useMemo, useState} from "react";

type ThemeMode = "light" | "dark";

const getInitialTheme: () => (ThemeMode) = () => {
  const stored = localStorage.getItem("submantheme");
  if(stored === "light" || stored === "dark") {
    return stored;
  }
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function useThemeMode() {
  const [mode, setMode] = useState<ThemeMode>(() => getInitialTheme());

  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", mode);
    localStorage.setItem("submantheme", mode);
  }, [mode]);

  return useMemo(
    () => ({
      mode,
      setMode,
      toggle: () => setMode((m) => (m === "dark" ? "light" : "dark")),
    }),
    [mode, setMode],
  )
}