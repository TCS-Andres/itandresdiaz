"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { CalendlyButton } from "@/components/calendly-button";
import { nav, navHref, navItemFor, site, audit } from "@/lib/site";
import { categories, servicesIn, SERVICES_PATH } from "@/lib/services";

const SECTION_IDS = nav.map((item) => item.href.slice(1));

/** A section counts as current once its top passes this share of the viewport. */
const SPY_LINE = 0.4;

/** Where a link sits in the nav, and its side padding (the underline spans the text only). */
type Pill = { left: number; width: number; pad: number } | null;

/**
 * Fixed header with a scroll-spy underline and a reading progress bar.
 * The sliding indicator follows 21st.dev's Animated Navigation Tabs pattern,
 * and the progress bar follows Motion Primitives' Scroll Progress, both
 * rebuilt on plain transforms so the header needs no animation library.
 */
export function SiteNav({
  current,
  cta,
}: {
  current?: string;
  /** Replaces "Book a call" as the main header button, e.g. the join link on /education. */
  cta?: { href: string; label: string };
} = {}) {
  // On a page of its own (`current`), the links lead back to the home page's
  // sections and the scroll spy rests on that page's own nav item.
  const home = !current;
  const pageId = navItemFor(current)?.href.slice(1) ?? null;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [activePill, setActivePill] = useState<Pill>(null);
  const [hoverPill, setHoverPill] = useState<Pill>(null);

  const progressRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;

      setScrolled(y > 24);
      if (progressRef.current) {
        const p = max > 0 ? Math.min(1, y / max) : 0;
        progressRef.current.style.transform = `scaleX(${p})`;
      }

      if (!home) {
        setActive(pageId);
        return;
      }

      // The last nav section whose top has crossed the spy line is current.
      // At the very bottom, the final section wins even if it is short.
      let section: string | null = null;
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= vh * SPY_LINE) section = id;
      }
      if (max > 0 && y >= max - 4) section = SECTION_IDS[SECTION_IDS.length - 1];
      setActive(section);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [home, pageId]);

  const measure = useCallback((id: string | null): Pill => {
    const link = id ? linkRefs.current[id] : null;
    return link
      ? { left: link.offsetLeft, width: link.offsetWidth, pad: parseFloat(getComputedStyle(link).paddingLeft) || 0 }
      : null;
  }, []);

  // Measure before paint so the underline never flashes at a stale position.
  useLayoutEffect(() => {
    setActivePill(measure(active));
  }, [active, measure]);

  useLayoutEffect(() => {
    if (hovered) setHoverPill(measure(hovered));
  }, [hovered, measure]);

  // Link widths change once the web fonts arrive and when the window resizes.
  useEffect(() => {
    const remeasure = () => setActivePill(measure(active));
    document.fonts?.ready.then(remeasure);
    window.addEventListener("resize", remeasure);
    return () => window.removeEventListener("resize", remeasure);
  }, [active, measure]);

  // Keep the page from scrolling behind the open mobile sheet, and tell the
  // sticky mobile call to action to step aside.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    document.documentElement.dataset.menu = open ? "open" : "";
    return () => {
      document.body.style.overflow = "";
      document.documentElement.dataset.menu = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        scrolled || open
          ? "border-b border-white/10 bg-navy/95 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container flex h-[72px] items-center justify-between gap-4 xl:gap-6">
        <a
          href={home ? "#top" : "/"}
          className="flex min-h-[44px] shrink-0 items-center"
          aria-label={`${site.name}, home`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-white-text.svg"
            alt={site.company}
            width={160}
            height={64}
            className="h-9 w-auto md:h-10"
          />
        </a>

        <nav
          className="relative hidden items-center lg:flex"
          aria-label="Primary"
          onMouseLeave={() => setHovered(null)}
        >
          {/* Hover highlight, slides between links rather than blinking on and off. */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-1/2 h-9 rounded-full bg-white/[0.08] transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(.22,1,.36,1)]"
            style={{
              width: hoverPill?.width ?? 0,
              transform: `translate(${hoverPill?.left ?? 0}px, -50%)`,
              opacity: hovered ? 1 : 0,
            }}
          />
          {/* Current section underline. */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1.5 left-0 h-[2px] rounded-full bg-orange transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
            style={{
              width: activePill ? activePill.width - activePill.pad * 2 : 0,
              transform: `translateX(${(activePill?.left ?? 0) + (activePill?.pad ?? 0)}px)`,
              opacity: activePill ? 1 : 0,
            }}
          />

          {nav.map((item) => {
            const id = item.href.slice(1);
            const isActive = active === id;
            const link = (
              <a
                key={item.href}
                ref={(node) => {
                  linkRefs.current[id] = node;
                }}
                href={navHref(item, current)}
                aria-current={isActive ? (home ? "location" : "page") : undefined}
                onMouseEnter={() => setHovered(id)}
                onFocus={() => setHovered(id)}
                onBlur={() => setHovered(null)}
                className={`relative inline-flex min-h-[44px] items-center gap-1 whitespace-nowrap px-2 font-display text-[14px] font-semibold transition-colors duration-200 ${
                  isActive ? "text-white" : "text-white/70 hover:text-white"
                }`}
              >
                {item.label}
                {item.menu && <Chevron className="h-3.5 w-3.5 opacity-60 transition-transform duration-200 group-hover/menu:rotate-180" />}
              </a>
            );
            if (!item.menu) return link;

            // The wrapper stays unpositioned so the link still measures against
            // the nav for the underline; the panel hangs off the nav itself.
            return (
              <div key={item.href} className="group/menu">
                {link}
                <ServicesPanel />
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          {/* With eight nav links there's no room for both buttons from 1024 to 1279px, so the audit button steps aside there. */}
          <a href={audit.href} className="btn-ghost-dark hidden min-h-[44px] whitespace-nowrap !px-5 !py-2.5 !text-sm md:inline-flex lg:hidden xl:inline-flex">
            {audit.navLabel}
          </a>
          {cta ? (
            <a href={cta.href} className="btn-primary hidden min-h-[44px] whitespace-nowrap !px-6 !py-2.5 !text-sm sm:inline-flex">
              {cta.label}
            </a>
          ) : (
            <CalendlyButton className="btn-primary hidden min-h-[44px] whitespace-nowrap !px-6 !py-2.5 !text-sm sm:inline-flex">
              Book a call
            </CalendlyButton>
          )}

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10 lg:hidden"
          >
            <span className="relative block h-4 w-5" aria-hidden="true">
              <span
                className={`absolute left-0 block h-[2px] w-5 bg-current transition-all duration-300 ${
                  open ? "top-[7px] rotate-45" : "top-0.5"
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] block h-[2px] w-5 bg-current transition-all duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 block h-[2px] w-5 bg-current transition-all duration-300 ${
                  open ? "top-[7px] -rotate-45" : "top-[13px]"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Reading progress, pinned to the bottom edge of the header. */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 -bottom-px h-[2px] transition-opacity duration-300 ${
          scrolled && !open ? "opacity-100" : "opacity-0"
        }`}
      >
        <span
          ref={progressRef}
          className="absolute inset-0 origin-left bg-warm-gradient"
          style={{ transform: "scaleX(0)" }}
        />
      </span>

      {/* Mobile sheet */}
      <div
        id="mobile-nav"
        className={`overflow-hidden border-t border-white/10 bg-navy transition-[max-height] duration-300 lg:hidden ${
          open ? "max-h-[calc(100dvh-72px)] overflow-y-auto" : "max-h-0 border-t-transparent"
        }`}
      >
        <nav className="container flex flex-col gap-1 py-5" aria-label="Mobile">
          {nav.map((item) => {
            const isActive = active === item.href.slice(1);
            const link = (
              <a
                key={item.href}
                href={navHref(item, current)}
                onClick={() => setOpen(false)}
                aria-current={isActive ? (home ? "location" : "page") : undefined}
                className={`flex flex-1 items-center justify-between rounded-lg px-2 py-3 font-display text-lg font-semibold transition-colors hover:bg-white/5 hover:text-white ${
                  isActive ? "text-white" : "text-white/75"
                }`}
              >
                {item.label}
                {isActive && <span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden="true" />}
              </a>
            );
            if (!item.menu) return link;

            return (
              <div key={item.href}>
                <div className="flex items-center gap-1">
                  {link}
                  <button
                    type="button"
                    onClick={() => setServicesOpen((v) => !v)}
                    aria-expanded={servicesOpen}
                    aria-controls="mobile-services"
                    aria-label={servicesOpen ? "Hide the list of services" : "Show the list of services"}
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-lg text-white/75 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    <Chevron className={`h-5 w-5 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`} />
                  </button>
                </div>
                <div id="mobile-services" hidden={!servicesOpen} className="mb-2 ml-2 border-l border-white/10 pl-3">
                  {categories.map((c) => (
                    <div key={c.key} className="pt-3">
                      <p className="eyebrow px-2 text-orange/80">{c.label}</p>
                      {servicesIn(c.key).map((svc) => (
                        <a
                          key={svc.slug}
                          href={svc.href}
                          onClick={() => setOpen(false)}
                          aria-current={current === svc.href ? "page" : undefined}
                          className={`block rounded-lg px-2 py-2.5 text-[16px] transition-colors hover:bg-white/5 hover:text-white ${
                            current === svc.href ? "font-semibold text-white" : "text-white/70"
                          }`}
                        >
                          {svc.name}
                        </a>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
          <a href={audit.href} className="btn-ghost-dark mt-3 w-full">
            {audit.heroLabel}
          </a>
          {cta ? (
            <a href={cta.href} onClick={() => setOpen(false)} className="btn-primary mt-2 w-full">
              {cta.label}
            </a>
          ) : (
            <CalendlyButton onClick={() => setOpen(false)} className="btn-primary mt-2 w-full">
              Book a call
            </CalendlyButton>
          )}
        </nav>
      </div>
    </header>
  );
}

function Chevron({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/**
 * The Services dropdown: every service, grouped. It opens on hover and on
 * keyboard focus (CSS only), and the Services link itself still goes to /services.
 */
function ServicesPanel() {
  return (
    <div className="pointer-events-none invisible absolute left-1/2 top-full z-10 w-[860px] max-w-[calc(100vw-2rem)] -translate-x-1/2 pt-3.5 opacity-0 transition-[opacity,visibility] duration-200 group-focus-within/menu:pointer-events-auto group-focus-within/menu:visible group-focus-within/menu:opacity-100 group-hover/menu:pointer-events-auto group-hover/menu:visible group-hover/menu:opacity-100">
      <div className="rounded-2xl border border-white/10 bg-navy p-6 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
        <div className="grid grid-cols-4 gap-5">
          {categories.map((c) => (
            <div key={c.key}>
              <a href={`${SERVICES_PATH}#${c.key}`} className="eyebrow text-orange transition-colors hover:text-gold">
                {c.label}
              </a>
              <ul className="mt-3 space-y-0.5">
                {servicesIn(c.key).map((svc) => (
                  <li key={svc.slug}>
                    <a href={svc.href} className="-mx-2 block rounded-lg px-2 py-2 transition-colors hover:bg-white/[0.07]">
                      <span className="block font-display text-[14px] font-semibold leading-snug text-white">{svc.name}</span>
                      <span className="mt-0.5 block text-[13px] leading-snug text-white/50">{svc.short}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
          <p className="text-[14px] text-white/55">
            Not sure where to start?{" "}
            <a href={audit.href} className="font-semibold text-white underline decoration-orange decoration-2 underline-offset-4 hover:text-orange">
              Take the free 8-System Audit
            </a>
          </p>
          <a href={SERVICES_PATH} className="whitespace-nowrap font-display text-[14px] font-bold text-orange hover:text-gold">
            See all services &rarr;
          </a>
        </div>
      </div>
    </div>
  );
}
