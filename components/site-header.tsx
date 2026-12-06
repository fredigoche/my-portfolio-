"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { navigationItems } from "@/lib/portfolio-data";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [activeHref, setActiveHref] = useState("#home");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main section[id]"),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActiveHref(`#${visible.target.id}`);
      },
      { rootMargin: "-35% 0px -55%", threshold: [0, 0.1, 0.3, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  const nextTheme = theme === "dark" ? "light" : "dark";
  const themeLabel = `Switch to ${nextTheme} theme`;

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Friday Fred Igoche, home">
        <span className="brand-mark">FI</span>
        <span className="brand-name">Friday Fred Igoche</span>
      </a>

      <button
        className="menu-button"
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Toggle navigation"}
        aria-expanded={menuOpen}
        aria-controls="site-nav"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>

      <nav
        className={`site-nav${menuOpen ? " open" : ""}`}
        id="site-nav"
        aria-label="Primary navigation"
      >
        {navigationItems.map((item) => (
          <a
            className={`nav-link${activeHref === item.href ? " active" : ""}`}
            href={item.href}
            key={item.href}
            aria-current={activeHref === item.href ? "location" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <button
          className="theme-toggle"
          type="button"
          aria-label={themeLabel}
          title={themeLabel}
          onClick={() => setTheme(nextTheme)}
        >
          {theme === "dark" ? (
            <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
          ) : (
            <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
          )}
          <span className="sr-only">Switch color theme</span>
        </button>
        <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>
          Let&apos;s Talk <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}
