"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

import { profile } from "@/data/profile";

const navItems = profile.nav;
const sectionIds = navItems.map((item) => item.id);
const primaryLinks = navItems.slice(0, -1);
const contactItem = navItems[navItems.length - 1];

function readTheme(): "dark" | "light" {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function Navbar() {
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const marker = window.innerHeight * 0.36;
      let current = "";

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (!element) continue;
        const top = element.getBoundingClientRect().top;
        if (top <= marker) current = id;
      }

      // The last section stays highlighted when the page is scrolled to the end.
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
      if (atBottom) current = sectionIds[sectionIds.length - 1];

      setActiveSection(current);
      setScrolled(window.scrollY > 12);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const toggleTheme = useCallback(() => {
    const next = readTheme() === "dark" ? "light" : "dark";
    const root = document.documentElement;
    root.classList.toggle("dark", next === "dark");
    try {
      window.localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked; the theme still switches for this visit.
    }
  }, []);

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-[#2E67C8] via-[#F5A623] to-[#FFD58A]"
      />

      <header
        className={[
          "fixed inset-x-0 top-0 z-50 transition-shadow duration-300",
          scrolled ? "shadow-[0_10px_34px_-18px_rgba(7,34,82,0.4)]" : "",
        ].join(" ")}
      >
        <div className="glass-nav border-b border-line">
          <nav
            aria-label="Primary"
            className="container-page flex h-[4.5rem] items-center justify-between gap-3 lg:h-20"
          >
            <a
              href="#home"
              onClick={() => setMenuOpen(false)}
              className="flex shrink-0 items-center gap-3 rounded-xl"
              aria-label="Dr. Nitin K. Khedkar — back to top"
            >
              <span className="inline-flex items-center rounded-xl bg-cream px-2 py-1.5 shadow-[0_4px_14px_-8px_rgba(7,34,82,0.45)] ring-1 ring-royal/10">
                <Image
                  src={profile.person.logo}
                  alt={profile.person.logoAlt}
                  width={760}
                  height={230}
                  priority
                  sizes="165px"
                  className="h-9 w-auto sm:h-10"
                />
              </span>
              <span className="hidden leading-tight min-[420px]:block xl:hidden 2xl:block">
                <span className="block font-display text-[13px] font-bold tracking-tight text-foreground">
                  Dr. Nitin K. Khedkar
                </span>
                <span className="block text-[11px] font-medium text-muted">
                  Dean &amp; Director, MIT-WPU
                </span>
              </span>
            </a>

            <div className="hidden items-center gap-0.5 xl:flex">
              {primaryLinks.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={[
                      "link-underline rounded-lg px-3 py-2 text-[13.5px] font-semibold transition-colors duration-200",
                      isActive
                        ? "text-brand"
                        : "text-foreground/80 hover:text-foreground",
                    ].join(" ")}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle dark mode"
                title="Toggle dark mode"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card/70 text-foreground transition-colors duration-200 hover:border-royal/40 hover:bg-card"
              >
                <Sun className="h-[18px] w-[18px] dark:hidden" aria-hidden="true" />
                <Moon className="hidden h-[18px] w-[18px] dark:block" aria-hidden="true" />
              </button>

              <a
                href={contactItem.href}
                aria-current={activeSection === contactItem.id ? "true" : undefined}
                className="btn btn-primary hidden !px-5 !py-2.5 !text-[13.5px] xl:inline-flex"
              >
                Get in Touch
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card/70 text-foreground transition-colors duration-200 hover:border-royal/40 hover:bg-card xl:hidden"
              >
                {menuOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </nav>
        </div>

        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="mobile-menu-panel absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-line shadow-[0_24px_50px_-24px_rgba(7,34,82,0.5)] xl:hidden"
            >
              <div className="container-page grid gap-1 py-4">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive ? "true" : undefined}
                      className={[
                        "flex items-center justify-between rounded-2xl px-4 py-3 font-display text-[15px] font-semibold transition-colors",
                        isActive
                          ? "bg-royal text-white"
                          : "text-foreground hover:bg-card-soft",
                      ].join(" ")}
                    >
                      {item.label}
                      <ArrowUpRight
                        className={[
                          "h-4 w-4",
                          isActive ? "text-gold-light" : "text-muted",
                        ].join(" ")}
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
                <a
                  href={profile.person.profilePdf}
                  download
                  onClick={() => setMenuOpen(false)}
                  className="btn btn-gold mt-2 w-full"
                >
                  Download Profile (PDF)
                </a>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>
    </>
  );
}
