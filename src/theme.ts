export type Theme = "sang" | "toi" | "sepia";

const KEY = "psy338-theme";

function isTheme(t: string | null | undefined): t is Theme {
  return t === "sang" || t === "toi" || t === "sepia";
}

export function getTheme(): Theme {
  const current = document.documentElement.dataset.theme;
  if (isTheme(current)) return current;
  try {
    const saved = localStorage.getItem(KEY);
    if (isTheme(saved)) return saved;
  } catch {
    /* bỏ qua lỗi localStorage */
  }
  return "sang";
}

export function applyTheme(t?: Theme) {
  const next = t ?? getTheme();
  document.documentElement.dataset.theme = next;
  if (t) {
    try {
      localStorage.setItem(KEY, t);
    } catch {
      /* bỏ qua lỗi localStorage */
    }
  }
}
