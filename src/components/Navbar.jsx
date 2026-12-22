import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useLanguage } from "../hooks/useLanguage";
import { MenuIcon, MonitorIcon, MoonIcon, SunIcon } from "./icons";

function navLinkClass({ isActive }) {
  return `relative inline-flex items-center min-h-[44px] px-0.5 text-[16px] font-medium no-underline transition-colors duration-150 ${
    isActive
      ? "font-semibold text-(--sn-ink) after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-1.5 after:h-0.5 after:bg-sn-jade"
      : "text-(--sn-muted) hover:text-(--sn-ink)"
  }`;
}

function ThemeToggle({ themePref, setThemePref, t, compact = false }) {
  const options = [
    { id: "system", label: t.themeSystem, icon: <MonitorIcon /> },
    { id: "light", label: t.themeLight, icon: <SunIcon /> },
    { id: "dark", label: t.themeDark, icon: <MoonIcon /> },
  ];

  return (
    <div
      role="group"
      aria-label={t.themeGroupLabel}
      className="inline-flex items-center p-0.5 rounded-[4px] border gap-0.5"
      style={{
        backgroundColor: "var(--sn-surface-sub)",
        borderColor: "var(--sn-border)",
      }}
    >
      {options.map((opt) => {
        const active = themePref === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => setThemePref(opt.id)}
            aria-pressed={active}
            aria-label={opt.label}
            title={opt.label}
            className={`min-h-[36px] min-w-[36px] px-2.5 inline-flex items-center justify-center gap-1.5 rounded-[3px] text-[14px] font-medium cursor-pointer transition-[background-color,color] duration-150 ${
              active
                ? "bg-(--sn-bg) text-(--sn-ink) shadow-[0_1px_2px_rgba(0,0,0,0.14)]"
                : "bg-transparent text-(--sn-muted) hover:text-(--sn-ink)"
            }`}
          >
            {opt.icon}
            {!compact && opt.id === "system" && (
              <span className="hidden lg:inline">{opt.label}</span>
            )}
            {compact && <span>{opt.label}</span>}
          </button>
        );
      })}
    </div>
  );
}

function Navbar({ themePref, setThemePref }) {
  const { lang, t, toggleLang } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const closeMenu = () => setIsMobileMenuOpen(false);

  // Đóng menu di động bằng phím Escape
  useEffect(() => {
    if (!isMobileMenuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMobileMenuOpen]);

  const navItems = [
    { to: "/", label: t.navHome, end: true },
    { to: "/duan", label: t.navWikis },
    { to: "/tienich", label: t.navTools },
    { to: "/lienhe", label: t.navContact },
  ];

  return (
    <>
      <div className="lambda-top-bar" aria-hidden="true" />
      <header
        className="sticky top-0 z-40 w-full border-b backdrop-blur-md"
        style={{
          backgroundColor: "var(--sn-nav-bg)",
          borderColor: "var(--sn-nav-border)",
          paddingTop: "env(safe-area-inset-top)",
        }}
      >
        <div className="max-w-[1180px] mx-auto px-3.5 sm:px-8 h-[72px] flex items-center justify-between gap-2 sm:gap-4">
          <Link
            to="/"
            onClick={closeMenu}
            aria-label="SongNgư.xyz"
            className="flex items-center gap-2 sm:gap-2.5 no-underline shrink-0 rounded-[4px] py-1"
            style={{ color: "var(--sn-ink)" }}
          >
            <span className="sr-only">SongNgư.xyz</span>
            <img
              src="/logo.svg"
              alt=""
              width="34"
              height="34"
              className="w-[30px] h-[30px] sm:w-[34px] sm:h-[34px] shrink-0"
            />
            <img
              src="/wordmark.svg"
              alt=""
              width="135"
              height="19"
              className="h-[17px] sm:h-[22px] w-auto block dark:hidden shrink-0 translate-y-[2px]"
            />
            <img
              src="/wordmark-dark.svg"
              alt=""
              width="135"
              height="19"
              className="h-[17px] sm:h-[22px] w-auto hidden dark:block shrink-0 translate-y-[2px]"
            />
          </Link>

          <nav
            aria-label={lang === "vi" ? "Điều hướng chính" : "Primary navigation"}
            className="hidden md:flex items-center gap-8"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={navLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={t.langToggleLabel}
              className="min-h-[38px] min-w-[42px] px-3 rounded-[4px] border text-[15px] font-semibold cursor-pointer transition-[border-color] duration-150 hover:border-sn-jade"
              style={{
                backgroundColor: "var(--sn-surface-sub)",
                borderColor: "var(--sn-border)",
                color: "var(--sn-ink)",
              }}
            >
              {lang === "vi" ? "EN" : "VI"}
            </button>

            <div className="hidden sm:block">
              <ThemeToggle
                themePref={themePref}
                setThemePref={setThemePref}
                t={t}
              />
            </div>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              aria-label={t.menuToggleLabel}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              className="md:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-[4px] border cursor-pointer"
              style={{
                backgroundColor: "var(--sn-surface-sub)",
                borderColor: "var(--sn-border)",
                color: "var(--sn-ink)",
              }}
            >
              <MenuIcon open={isMobileMenuOpen} />
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div
            id="mobile-menu"
            className="md:hidden border-t px-5 py-4"
            style={{
              backgroundColor: "var(--sn-bg)",
              borderColor: "var(--sn-border)",
            }}
          >
            <nav
              aria-label={
                lang === "vi" ? "Điều hướng di động" : "Mobile navigation"
              }
              className="flex flex-col gap-1"
            >
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={closeMenu}
                  className={navLinkClass}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div
              className="mt-4 pt-4 border-t flex flex-wrap items-center justify-between gap-3"
              style={{ borderColor: "var(--sn-border)" }}
            >
              <span className="text-[15px]" style={{ color: "var(--sn-muted)" }}>
                {t.themeGroupLabel}
              </span>
              <ThemeToggle
                themePref={themePref}
                setThemePref={setThemePref}
                t={t}
                compact
              />
            </div>
          </div>
        )}
      </header>
    </>
  );
}

export default Navbar;
