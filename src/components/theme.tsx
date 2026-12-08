"use client";

import { useEffect, useRef, useState } from "react";

const themes = [
  { value: "light", label: "Light", icon: "fa-sun" },
  { value: "dark", label: "Dark", icon: "fa-moon" },
  { value: "auto", label: "Auto", icon: "fa-circle-half-stroke" },
] as const;
type Theme = (typeof themes)[number]["value"];

export function ThemePicker() {
  const [theme, setTheme] = useState<Theme>("auto");
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    function sync() {
      let stored: string | null = null;
      try {
        stored = localStorage.getItem("theme");
      } catch {}
      const selected =
        stored === "light" || stored === "dark" ? stored : "auto";
      document.documentElement.dataset.bsTheme =
        selected === "auto"
          ? preference.matches
            ? "dark"
            : "light"
          : selected;
      setTheme(selected);
    }
    sync();
    preference.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    return () => {
      preference.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onClick = (event: MouseEvent) => {
      if (
        event.target instanceof Node &&
        !container.current?.contains(event.target)
      )
        setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function select(value: Theme) {
    try {
      localStorage.setItem("theme", value);
    } catch {}
    document.documentElement.dataset.bsTheme =
      value === "auto"
        ? window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : value;
    setTheme(value);
    setOpen(false);
    button.current?.focus();
  }

  return (
    <div
      className="dropdown position-fixed bottom-0 end-0 mb-3 me-3 bd-mode-toggle"
      ref={container}
    >
      <button
        ref={button}
        className="btn btn-outline-secondary py-2 dropdown-toggle d-flex align-items-center"
        id="bd-theme"
        type="button"
        aria-expanded={open}
        aria-controls="bd-theme-options"
        aria-label={`Toggle theme (${theme})`}
        onClick={() => setOpen(!open)}
      >
        <i
          className={`fa-solid ${themes.find((option) => option.value === theme)?.icon} me-2 theme-icon-active`}
          aria-hidden="true"
        />
        <span className="visually-hidden" id="bd-theme-text">
          Toggle theme
        </span>
      </button>
      <ul
        id="bd-theme-options"
        className={`dropdown-menu dropdown-menu-end shadow${open ? " show" : ""}`}
        aria-labelledby="bd-theme-text"
      >
        {themes.map(({ value, label, icon }) => (
          <li key={value}>
            <button
              type="button"
              className={`dropdown-item d-flex align-items-center${theme === value ? " active" : ""}`}
              aria-pressed={theme === value}
              onClick={() => select(value)}
            >
              <i className={`fa-solid ${icon} me-2`} aria-hidden="true" />
              {label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
