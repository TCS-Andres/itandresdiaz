"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { Reveal } from "@/components/reveal";
import { ArrowLeftIcon, ArrowRightIcon, PlayIcon } from "@/components/icons";
import { useVideoDialog } from "@/components/testimonials/video-dialog";
import { cardSrc, formatDuration, testimonials as items, testimonialsSection as copy } from "@/lib/testimonials";

/** Width of one card. Everything else in the stage is measured from it. */
const CARD_W = "min(290px, 62vw)";
/** How far apart neighbouring cards sit, as a share of a card's width. */
const SPREAD = 0.78;

const wrap = (n: number, length: number) => ((n % length) + length) % length;
const pad = (n: number) => String(n).padStart(2, "0");

// Cards shown either side of the front one. The rest wait offstage.
const BEFORE = Math.min(2, Math.floor((items.length - 1) / 2));
const AFTER = Math.min(2, Math.ceil((items.length - 1) / 2));

/**
 * Homepage carousel of the video testimonials, as a 3D coverflow. Ported from
 * the Glassy Coverflow Carousel on 21st.dev (automateflows), restyled in the
 * site's colors and type, with no animation library.
 *
 * `index` keeps counting past the ends and is wrapped onto the list, so the row
 * loops forever. Each card is keyed by its slot number, so moving one step
 * slides the cards already on stage instead of rebuilding them, and the card
 * that wraps around comes in from offstage rather than flying across.
 */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [drag, setDrag] = useState(0);
  const [dragging, setDragging] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ x: number; y: number; time: number; step: number; horizontal: boolean } | null>(null);
  const suppressClickUntil = useRef(0);
  const focusFront = useRef(false);
  const { open, element: dialog } = useVideoDialog();

  const activeIndex = wrap(index, items.length);
  const active = items[activeIndex];
  const slots = Array.from({ length: BEFORE + AFTER + 3 }, (_, p) => index + p - BEFORE - 1);

  // After arrow keys move the carousel while a card had focus, keep focus on the front card.
  useEffect(() => {
    if (!focusFront.current) return;
    focusFront.current = false;
    stage.current?.querySelector<HTMLButtonElement>("[data-active]")?.focus({ preventScroll: true });
  }, [index]);

  const go = (next: number) => {
    setIndex(next);
    setDrag(0);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const keys: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      Home: index - activeIndex,
      End: index - activeIndex + items.length - 1,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    focusFront.current = (e.target as HTMLElement).closest("[data-card]") !== null;
    go(keys[e.key]);
  };

  const pointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!e.isPrimary || (e.pointerType === "mouse" && e.button !== 0)) return;
    const front = stage.current?.querySelector<HTMLElement>("[data-active]");
    const step = (front?.offsetWidth ?? 290) * SPREAD;
    gesture.current = { x: e.clientX, y: e.clientY, time: performance.now(), step, horizontal: false };
  };

  const pointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const g = gesture.current;
    if (!g) return;
    const dx = e.clientX - g.x;
    const dy = e.clientY - g.y;
    // A mostly vertical move is the page scrolling: let it go.
    if (!g.horizontal && Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) {
      gesture.current = null;
      return;
    }
    if (!g.horizontal && Math.abs(dx) > 8) {
      g.horizontal = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      setDragging(true);
    }
    if (g.horizontal) setDrag(Math.max(-1.2, Math.min(1.2, dx / g.step)));
  };

  const pointerUp = (e: PointerEvent<HTMLDivElement>, cancel = false) => {
    const g = gesture.current;
    gesture.current = null;
    if (g?.horizontal) {
      const dx = e.clientX - g.x;
      const speed = Math.abs(dx) / Math.max(1, performance.now() - g.time);
      const far = Math.abs(dx) > Math.min(55, g.step * 0.23);
      const flick = Math.abs(dx) > 14 && speed > 0.35;
      if (!cancel && (far || flick)) setIndex((i) => i + (dx < 0 ? 1 : -1));
      // The release would otherwise count as a click on whatever card is under it.
      suppressClickUntil.current = performance.now() + 300;
    }
    setDrag(0);
    setDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
  };

  return (
    <section id="testimonials" className="section relative overflow-hidden bg-cream" aria-labelledby="testimonials-title">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse at 50% 55%, rgba(242,141,61,0.13), transparent 65%)" }}
      />

      <div className="container relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-orange-600">{copy.eyebrow}</p>
          <h2 id="testimonials-title" className="headline mt-4">
            {copy.title}
          </h2>
          <p className="lede mt-5">{copy.lede}</p>
        </Reveal>
      </div>

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Video testimonials"
        onKeyDown={onKeyDown}
        className="relative mt-10 md:mt-14"
      >
        <div
          ref={stage}
          data-dragging={dragging || undefined}
          onPointerDown={pointerDown}
          onPointerMove={pointerMove}
          onPointerUp={(e) => pointerUp(e)}
          onPointerCancel={(e) => pointerUp(e, true)}
          className="relative flex cursor-grab touch-pan-y select-none items-center justify-center [perspective:1100px] [transform-style:preserve-3d] data-[dragging]:cursor-grabbing"
          style={{ "--card-w": CARD_W, height: `calc(${CARD_W} * 1.25 + 4rem)` } as CSSProperties}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1 left-1/2 h-9 w-[min(620px,82vw)] -translate-x-1/2 rounded-[50%] bg-navy/25 blur-xl"
          />

          {slots.map((slot) => {
            const item = items[wrap(slot, items.length)];
            const d = slot - index;
            const offset = d + drag;
            const abs = Math.abs(offset);
            const offstage = d < -BEFORE || d > AFTER;
            const front = slot === index;
            const length = formatDuration(item.seconds);
            return (
              <button
                key={slot}
                type="button"
                data-card
                data-active={front || undefined}
                tabIndex={front ? 0 : -1}
                aria-hidden={offstage || undefined}
                aria-label={front ? `Play ${item.name}'s testimonial, ${length}` : `Show ${item.name}'s testimonial`}
                onClick={() => {
                  if (performance.now() < suppressClickUntil.current) return;
                  if (front) open(item);
                  else go(index + d);
                }}
                className="group absolute w-[var(--card-w)] rounded-[22px] border border-line bg-white p-1.5 shadow-[0_18px_36px_rgba(28,25,42,0.16)] transition-[transform,opacity,box-shadow] duration-700 ease-[cubic-bezier(.22,1,.36,1)] [backface-visibility:hidden] will-change-transform data-[active]:shadow-[0_26px_56px_rgba(28,25,42,0.26)] motion-reduce:transition-none"
                style={{
                  transform: `translate3d(calc(${offset} * var(--card-w) * ${SPREAD}), 0, ${-Math.min(abs, 3) * 130}px) rotateY(${-Math.max(-42, Math.min(42, offset * 30))}deg) scale(${1 - Math.min(abs, 3) * 0.08})`,
                  opacity: offstage ? 0 : 1,
                  zIndex: 10 - Math.abs(d),
                  pointerEvents: offstage ? "none" : undefined,
                  transition: dragging ? "none" : undefined,
                }}
              >
                <span className="relative block aspect-[4/5] overflow-hidden rounded-[16px] bg-navy">
                  <Image
                    src={cardSrc(item.slug)}
                    alt=""
                    fill
                    sizes="290px"
                    draggable={false}
                    className="pointer-events-none object-cover"
                  />
                  {/* Cards further back sit in shade. */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-navy transition-opacity duration-500 motion-reduce:transition-none"
                    style={{ opacity: Math.min(abs, 2) * 0.2 }}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-navy/70 to-transparent transition-opacity duration-300 ${front ? "opacity-100" : "opacity-0"}`}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-3.5 left-1/2 flex min-h-[44px] -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/60 bg-white/95 px-4 font-display text-[13px] font-bold text-navy shadow-soft backdrop-blur transition-[opacity,background-color] duration-200 group-hover:bg-orange ${front ? "opacity-100" : "opacity-0"}`}
                  >
                    <PlayIcon className="h-3.5 w-3.5" />
                    {copy.watch} &middot; {length}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="container mt-8 flex flex-col items-center text-center">
          {/* Re-keyed so each new quote fades in. */}
          <div key={active.slug} className="min-h-[8.5rem] max-w-2xl animate-fade-in motion-reduce:animate-none md:min-h-[7rem]">
            <p className="font-display text-xl font-bold leading-snug tracking-tighter text-navy md:text-2xl">
              &ldquo;{active.short ?? active.quote}&rdquo;
            </p>
            <p className="mt-3 text-sm leading-snug">
              <span className="font-display font-bold text-navy">{active.name}</span>
              <span className="text-navy-300"> &middot; {active.role}</span>
            </p>
          </div>

          <div
            role="group"
            aria-label="Carousel controls"
            className="mt-2 flex items-center gap-3 rounded-full border border-line bg-white/90 py-1.5 pl-5 pr-1.5 shadow-soft backdrop-blur"
          >
            <span aria-hidden="true" className="flex items-center gap-1.5 border-r border-line pr-4 font-display text-xs font-bold tabular-nums text-navy-300">
              <span className="text-navy">{pad(activeIndex + 1)}</span>/<span>{pad(items.length)}</span>
            </span>
            <span className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => go(index - 1)}
                aria-label="Previous testimonial"
                className="grid h-11 w-11 place-items-center rounded-full text-navy transition-colors hover:bg-navy/[0.06]"
              >
                <ArrowLeftIcon className="h-[18px] w-[18px]" />
              </button>
              <button
                type="button"
                onClick={() => open(active)}
                aria-label={`Play ${active.name}'s testimonial, ${formatDuration(active.seconds)}`}
                className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-b from-orange-300 to-orange text-white shadow-glow transition-transform hover:scale-105"
              >
                <PlayIcon className="h-4 w-4 translate-x-px drop-shadow-[0_2px_2px_rgba(0,0,0,0.12)]" />
              </button>
              <button
                type="button"
                onClick={() => go(index + 1)}
                aria-label="Next testimonial"
                className="grid h-11 w-11 place-items-center rounded-full text-navy transition-colors hover:bg-navy/[0.06]"
              >
                <ArrowRightIcon className="h-[18px] w-[18px]" />
              </button>
            </span>
          </div>

          <p className="mt-4 hidden text-xs text-navy-300 sm:block">{copy.hint}</p>

          <a href={copy.href} className="btn-ghost-light mt-8">
            {copy.cta}
            <ArrowRightIcon className="h-4 w-4" />
          </a>
        </div>

        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {`${active.name}, ${activeIndex + 1} of ${items.length}`}
        </p>
      </div>

      {dialog}
    </section>
  );
}
