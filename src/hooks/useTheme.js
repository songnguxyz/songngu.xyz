import { useCallback, useEffect, useState } from "react";
import { readStored } from "./usePersistedState";

const STORAGE_KEY = "theme";

function getSystemIsDark() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );
}

function getInitialPref() {
  const saved = readStored(STORAGE_KEY);
  if (saved === "light" || saved === "dark") return saved;
  return "system";
}

function writePref(pref) {
  try {
    if (pref === "system") {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, pref);
    }
  } catch {
    /* Không lưu được vẫn áp dụng bình thường */
  }
}

/**
 * Quản lý giao diện 3 trạng thái: "system" (theo thiết bị), "light", "dark".
 * Đồng bộ <meta name="color-scheme">, class html.dark, <meta name="theme-color">
 * và lắng nghe thay đổi từ hệ điều hành cũng như tab khác.
 */
export function useTheme() {
  const [themePref, setThemePrefState] = useState(getInitialPref);
  const [systemDark, setSystemDark] = useState(getSystemIsDark);

  const resolvedTheme =
    themePref === "light" || themePref === "dark"
      ? themePref
      : systemDark
        ? "dark"
        : "light";

  const setThemePref = useCallback((nextPref) => {
    const normalized =
      nextPref === "light" || nextPref === "dark" ? nextPref : "system";
    setThemePrefState(normalized);
    writePref(normalized);
  }, []);

  // Lắng nghe thay đổi từ hệ điều hành (prefers-color-scheme)
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return undefined;
    }
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e) => setSystemDark(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Đồng bộ khi người dùng đổi giao diện ở tab khác
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== STORAGE_KEY) return;
      if (e.newValue === "light" || e.newValue === "dark") {
        setThemePrefState(e.newValue);
      } else {
        setThemePrefState("system");
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // Áp dụng lên DOM + <meta name="color-scheme"> + <meta name="theme-color">
  useEffect(() => {
    const isDark = resolvedTheme === "dark";
    const root = document.documentElement;
    root.classList.toggle("dark", isDark);
    root.dataset.themePref = themePref;

    const csMeta = document.querySelector('meta[name="color-scheme"]');
    if (csMeta) {
      csMeta.setAttribute(
        "content",
        themePref === "system" ? "light dark" : themePref,
      );
    }

    document
      .querySelectorAll('meta[name="theme-color"]')
      .forEach((meta) => {
        if (themePref === "system") {
          const media = meta.getAttribute("media") || "";
          if (media.includes("dark")) meta.setAttribute("content", "#0b0a1f");
          else meta.setAttribute("content", "#ffffff");
        } else {
          meta.setAttribute("content", isDark ? "#0b0a1f" : "#ffffff");
        }
      });
  }, [themePref, resolvedTheme]);

  return {
    themePref,
    resolvedTheme,
    isDark: resolvedTheme === "dark",
    systemDark,
    setThemePref,
  };
}
