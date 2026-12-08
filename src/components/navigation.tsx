"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

const links = [
  ["/", "Home"],
  ["/projects", "Projects"],
  ["/writing", "Writing"],
  ["/about", "About me"],
];

export function Navigation() {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!expanded) return;
    const onClick = (event: MouseEvent) => {
      if (event.target instanceof Node && !nav.current?.contains(event.target))
        setExpanded(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setExpanded(false);
      button.current?.focus();
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [expanded]);

  return (
    <nav className="custom-navbar" aria-label="Main navigation" ref={nav}>
      <div className="site-shell navbar-content">
        <Link
          className="navbar-logo"
          href="/"
          aria-label="Tanaka Mawere home"
          onClick={() => setExpanded(false)}
        >
          tanaka<span>.</span>
          <small>MAWERE</small>
        </Link>
        <button
          className="navbar-toggle"
          id="navbarToggle"
          ref={button}
          type="button"
          aria-label="Toggle navigation"
          aria-controls="navbarMenu"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          <span aria-hidden="true">☰</span>
        </button>
        <ul
          className={`navbar-menu${expanded ? " active" : ""}`}
          id="navbarMenu"
        >
          {links.map(([url, label]) => (
            <li className="navbar-item" key={url}>
              <Link
                className="navbar-link"
                href={url}
                aria-current={
                  pathname === url || pathname.startsWith(`${url}/`)
                    ? "page"
                    : undefined
                }
                onClick={() => setExpanded(false)}
              >
                {label}
              </Link>
            </li>
          ))}
          <li className="navbar-item">
            <a
              className="navbar-contact"
              href={`mailto:${site.email}`}
              onClick={() => setExpanded(false)}
            >
              Say hello <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
