"use client";

import { useState } from "react";
import { PauseIcon, PlayIcon, UserIcon } from "@/components/icons";
import { Stars } from "@/components/education/parts";
import type { Review } from "@/lib/education";

/** Deal the reviews into `n` columns, left to right, like cards. */
function deal(items: Review[], n: number) {
  const cols: Review[][] = Array.from({ length: n }, () => []);
  items.forEach((item, i) => cols[i % n].push(item));
  return cols;
}

function initials(name: string) {
  return name
    .replace(/[^A-Za-z ]/g, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

function ReviewCard({ item, source }: { item: Review; source: string }) {
  const anonymous = item.name === "Workshop attendee";
  return (
    <figure className="rounded-2xl border border-line bg-white p-6 shadow-soft">
      <Stars />
      <blockquote className="mt-4 text-[15.5px] leading-relaxed text-navy">&ldquo;{item.quote}&rdquo;</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span
          aria-hidden="true"
          className={`grid h-10 w-10 shrink-0 place-items-center rounded-full font-display text-sm font-bold ${
            anonymous ? "bg-navy-100 text-navy-400" : "brand-tile text-white"
          }`}
        >
          {anonymous ? <UserIcon className="h-[18px] w-[18px]" /> : initials(item.name)}
        </span>
        <span className="leading-tight">
          <span className="block font-display text-[15px] font-bold text-navy">{item.name}</span>
          <span className="block text-[13px] text-navy-300">{source}</span>
        </span>
      </figcaption>
    </figure>
  );
}

/**
 * Columns of review cards that drift up and down, after the Testimonials
 * Vertical Marquee (scrollxui) on 21st.dev, rebuilt as plain CSS. Each column
 * holds its cards twice and slides by exactly half, so the loop has no seam.
 * The copy is hidden from screen readers, and hovering, focusing or the pause
 * button stops the motion. With reduced motion it's a plain, still grid.
 */
export function ReviewWall({ items, source }: { items: Review[]; source: string }) {
  const [paused, setPaused] = useState(false);
  const layouts = [
    { cols: 1, className: "md:hidden" },
    { cols: 2, className: "hidden md:grid lg:hidden" },
    { cols: 3, className: "hidden lg:grid" },
  ];
  const speeds = [44, 52, 48];

  return (
    <div className="relative">
      {layouts.map(({ cols, className }) => (
        <div
          key={cols}
          data-paused={paused || undefined}
          className={`review-wall grid gap-4 md:gap-5 ${className}`}
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
        >
          {deal(items, cols).map((column, c) => (
            <div key={c} className="review-col">
              <div
                className={`review-track ${c % 2 ? "review-reverse" : ""}`}
                style={{ animationDuration: `${speeds[c] + column.length}s` }}
              >
                {[0, 1].map((copy) => (
                  <ul
                    key={copy}
                    aria-hidden={copy === 1 || undefined}
                    className={`flex flex-col gap-4 pb-4 md:gap-5 md:pb-5 ${copy === 1 ? "review-dup" : ""}`}
                  >
                    {column.map((item, i) => (
                      <li key={`${item.name}-${i}`}>
                        <ReviewCard item={item} source={source} />
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          ))}
        </div>
      ))}

      <div className="review-toggle mt-6 flex justify-center">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-white px-5 font-display text-sm font-bold text-navy shadow-soft transition-colors hover:border-navy/30"
        >
          {paused ? <PlayIcon className="h-3.5 w-3.5" /> : <PauseIcon className="h-3.5 w-3.5" />}
          {paused ? "Play the reviews" : "Pause the reviews"}
        </button>
      </div>
    </div>
  );
}
