"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowIcon, BrandMark, ChevronIcon } from "./landing-icons";

const navigation = [
  { label: "How it works", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Guides", href: "#faq" },
  { label: "Integrations", href: "#integrations" },
];

export function SiteHeader({
  appUrl,
  repositoryUrl,
}: {
  appUrl: string;
  repositoryUrl: string;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="header-inner">
        <Link href="/" aria-label="Promptopia home" className="brand-link">
          <BrandMark /> Promptopia
        </Link>
        <nav aria-label="Main navigation" className="desktop-navigation">
          {navigation.map((link) => (
            <a className="quiet-link" href={link.href} key={link.href}>
              {link.label}
              {link.label === "Integrations" && (
                <ChevronIcon width="12" height="12" />
              )}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a
            className="quiet-link hidden lg:inline-flex"
            href={repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a className="nav-cta hidden sm:inline-flex" href={appUrl}>
            Get started <ArrowIcon width="16" height="16" />
          </a>
          <button
            className="menu-toggle"
            ref={menuButton}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d={
                  menuOpen ? "m6 6 12 12M6 18 18 6" : "M4 7h16M4 12h16M4 17h16"
                }
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className="mobile-navigation"
        hidden={!menuOpen}
      >
        {navigation.map((link) => (
          <a
            href={link.href}
            key={link.href}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
            <ArrowIcon width="16" height="16" />
          </a>
        ))}
        <a href={appUrl} onClick={() => setMenuOpen(false)}>
          Try Promptopia Now <ArrowIcon width="16" height="16" />
        </a>
      </nav>
    </header>
  );
}
