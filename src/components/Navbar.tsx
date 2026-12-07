"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

const navigationLinks = [
  { label: "Projects", href: "/#projects" },
  { label: "Competitions", href: "/competitions" },
  { label: "Experience", href: "/#experience" },
];

const navigationLinkClassName =
  "rounded font-body-md text-sm text-on-surface-variant transition-colors duration-150 hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

const contactLinkClassName =
  "group inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full bg-primary px-3 py-1.5 font-body-md text-sm font-medium text-primary-foreground motion-safe:transition-[background-color,transform] motion-safe:duration-150 hover:bg-primary/85 motion-safe:active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let previousScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 50);

      if (isMenuOpen || currentScrollY <= 50) {
        setIsVisible(true);
      } else if (Math.abs(currentScrollY - previousScrollY) > 8) {
        setIsVisible(currentScrollY < previousScrollY);
        previousScrollY = currentScrollY;
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMenuOpen]);

  return (
    <nav
      aria-label="Main navigation"
      className={`fixed top-0 z-50 w-full motion-safe:transition-[opacity,transform] motion-safe:duration-300 motion-safe:ease-in-out ${
        scrolled
          ? "bg-linear-to-b from-background/80 to-transparent backdrop-blur-xl"
          : "bg-transparent"
      } ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-2 opacity-0"
      }`}
      inert={!isVisible}
      id="navbar"
    >
      <div className="mx-auto grid h-16 max-w-container-max grid-cols-[1fr_auto] items-center px-margin-mobile md:grid-cols-[1fr_auto_auto] md:px-margin-desktop">
        <Link
          className="group flex w-fit items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          href="/"
          aria-label="Ismail home"
        >
          <span className="flex size-8 items-center justify-center rounded-lg border border-surface-stroke bg-surface-container text-primary transition-colors duration-150 group-hover:bg-primary-container group-hover:text-surface-container-low">
            <span className="brand-mark size-4" aria-hidden="true" />
          </span>
          <span className="font-headline-md text-lg font-medium text-text-primary">
            Ismail<span className="font-normal text-text-muted">_</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:mr-8 md:flex md:justify-self-end">
          {navigationLinks.map((link) => (
            <Link
              className={navigationLinkClassName}
              href={link.href}
              key={link.label}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center justify-self-end gap-3">
          <Link className={contactLinkClassName} href="/#contact">
            Contact
            <ArrowRight
              aria-hidden
              className="size-3.5 shrink-0 motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5"
            />
          </Link>
          <button
            className="flex size-11 items-center justify-center rounded-md text-text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary md:hidden"
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path
                d={
                  isMenuOpen ? "M5 5 19 19M19 5 5 19" : "M4 7h16M4 12h16M4 17h16"
                }
              />
            </svg>
          </button>
        </div>
      </div>

      <div
        className={`absolute w-full border-b border-surface-stroke bg-surface-container md:hidden ${
          isMenuOpen ? "" : "hidden"
        }`}
        id="mobile-navigation"
      >
        <div className="mx-auto flex max-w-container-max flex-col gap-1 px-margin-mobile py-3">
          {navigationLinks.map((link) => (
            <Link
              className={`${navigationLinkClassName} rounded-lg px-3 py-3`}
              href={link.href}
              key={link.label}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
