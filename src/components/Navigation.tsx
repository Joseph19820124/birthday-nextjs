"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { href: "#hero", label: "Home" },
  { href: "#memories", label: "Memories" },
  { href: "#messages", label: "Messages" },
  { href: "#surprise", label: "Surprise" },
  { href: "#future", label: "Future" },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offsetTop = targetElement.getBoundingClientRect().top + window.pageYOffset - 70;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 py-4 transition-all duration-300 ${
        isScrolled
          ? "bg-[#FFF5F7]/95 backdrop-blur-md shadow-[0_2px_20px_rgba(255,182,193,0.2)]"
          : ""
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 flex justify-between items-center">
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, "#hero")}
          className="font-[var(--font-script)] text-2xl font-bold text-[var(--color-text)] flex items-center gap-2"
        >
          <span className="text-[var(--color-primary-dark)]">&#10084;</span>
          <span>For 小文</span>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex list-none gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-[0.95rem] font-medium text-[var(--color-text)] px-4 py-2 rounded-lg transition-all duration-200 hover:text-[var(--color-primary-dark)] hover:bg-[rgba(255,182,193,0.2)]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden w-8 h-8 relative"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-0.5 bg-[var(--color-text)] rounded transition-all duration-300 ${
              isMenuOpen ? "bg-transparent" : ""
            }`}
          />
          <span
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-[var(--color-text)] rounded transition-all duration-300 ${
              isMenuOpen ? "rotate-45 -translate-y-1/2" : "-translate-y-[calc(50%+8px)]"
            }`}
          />
          <span
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-[var(--color-text)] rounded transition-all duration-300 ${
              isMenuOpen ? "-rotate-45 -translate-y-1/2" : "translate-y-[calc(-50%+8px)]"
            }`}
          />
        </button>

        {/* Mobile Menu */}
        <ul
          className={`md:hidden fixed top-[60px] left-0 right-0 bg-[#FFF5F7]/98 backdrop-blur-md flex flex-col items-center py-8 gap-4 transition-all duration-300 ${
            isMenuOpen
              ? "opacity-100 visible translate-y-0"
              : "opacity-0 invisible -translate-y-full"
          }`}
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-lg font-medium text-[var(--color-text)] px-8 py-4 rounded-lg transition-all duration-200 hover:text-[var(--color-primary-dark)] hover:bg-[rgba(255,182,193,0.2)]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
