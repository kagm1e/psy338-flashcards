import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { applyTheme, getTheme, type Theme } from "../theme";
import { TOTAL_CARDS, CHAPTERS } from "../data/chapters";
import { IconBook, IconMoon, IconSun } from "./Icons";

const NAV_ITEMS: Array<{ to: string; label: string; end?: boolean; short: string }> = [
  { to: "/", label: "I. Tổng quan", short: "Tổng quan", end: true },
  { to: "/flashcards", label: "Flashcard", short: "Flashcard" },
  { to: "/doc-hieu", label: "III. Đọc hiểu", short: "Đọc hiểu" },
  { to: "/viet-tinh-huong", label: "IV. Viết tình huống", short: "Viết" },
];

const THEME_OPTIONS: Array<{ value: Theme; label: string; Icon: typeof IconSun }> = [
  { value: "sang", label: "Sáng", Icon: IconSun },
  { value: "toi", label: "Tối", Icon: IconMoon },
  { value: "sepia", label: "Sepia", Icon: IconBook },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const t = getTheme();
    return t;
  });
  const { pathname } = useLocation();
  const isStudy = /^\/flashcards\/[^/]+\/?$/.test(pathname);

  useEffect(() => {
    applyTheme(theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "toi" ? "#12111c" : theme === "sepia" ? "#f2e7d3" : "#f5efe4");
  }, [theme]);

  return (
    <div className={`app-shell ${isStudy ? "app-shell--study" : ""}`}>
      <header className="site-header">
        <div className="site-header__inner">
          <Link to="/" className="brand" aria-label="Về trang tổng quan">
            <span className="brand__mark" aria-hidden="true">
              P
            </span>
            <span className="brand__text">
              <span className="brand__title">English in Professional Practice</span>
              <span className="brand__sub">PSYC 338 · Revision Guide &amp; Flashcards</span>
            </span>
          </Link>

          <div className="theme-switch" role="group" aria-label="Chọn giao diện">
            {THEME_OPTIONS.map(({ value, label, Icon }) => (
              <button
                key={value}
                type="button"
                onClick={() => setTheme(value)}
                className={`theme-switch__btn ${theme === value ? "is-active" : ""}`}
                aria-pressed={theme === value}
                title={`Giao diện ${label}`}
              >
                <Icon width={15} height={15} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        <nav className="site-nav" aria-label="Điều hướng chính">
          <div className="site-nav__inner">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-tab ${isActive ? "is-active" : ""}`}
              >
                <span className="nav-tab__full">{item.label}</span>
                <span className="nav-tab__short">{item.short}</span>
              </NavLink>
            ))}
            <span className="site-nav__meta" aria-hidden="true">
              {CHAPTERS.length} chương · {TOTAL_CARDS} từ
            </span>
          </div>
        </nav>
      </header>

      <main className={`site-main ${isStudy ? "site-main--study" : ""}`}>{children}</main>

      {!isStudy ? (
        <footer className="site-footer">
          <div className="site-footer__inner">
            <div>
              <p className="site-footer__title">
                English in Professional Practice · PSYC 338
              </p>
              <p className="site-footer__note">
                Biên soạn dựa trên <em>Final Examination Revision Guide</em> — Lecturer: Nguyen Huu Hanh,
                Hanoi · 2026. Chủ đề 9 (Prevention) và 10 (Intervention) được gộp thành Chương 9 để bộ chọn
                giữ đúng 9 chương mà vẫn đủ toàn bộ từ vựng.
              </p>
            </div>
            <div className="site-footer__stats">
              <span>
                <strong>{CHAPTERS.length}</strong> chương
              </span>
              <span>
                <strong>{TOTAL_CARDS}</strong> từ vựng
              </span>
            </div>
          </div>
        </footer>
      ) : null}
    </div>
  );
}
