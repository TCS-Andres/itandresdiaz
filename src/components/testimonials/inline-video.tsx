"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PlayIcon } from "@/components/icons";
import { formatDuration, posterSrc, videoSrc, type Testimonial } from "@/lib/testimonials";

/** Fired on window when a testimonial starts, so any other one on the page pauses. */
const PLAY_EVENT = "testimonial:play";

/**
 * A testimonial video that sits on the page behind its cover until played.
 * The <video> is always mounted with preload="none", so nothing downloads until
 * the visitor presses play, and `play()` runs inside the click itself, which is
 * what lets iPhones start it with sound.
 */
export function InlineVideo({ item, priority = false }: { item: Testimonial; priority?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const onOther = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== item.slug) video.current?.pause();
    };
    window.addEventListener(PLAY_EVENT, onOther);
    return () => window.removeEventListener(PLAY_EVENT, onOther);
  }, [item.slug]);

  const start = () => {
    setStarted(true);
    video.current?.play().catch(() => {});
    video.current?.focus();
  };

  return (
    <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-navy shadow-elevated">
      <video
        ref={video}
        src={videoSrc(item.slug)}
        poster={posterSrc(item.slug)}
        preload="none"
        playsInline
        controls={started}
        tabIndex={started ? 0 : -1}
        aria-label={`${item.name}'s testimonial`}
        onPlay={() => window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: item.slug }))}
        className="h-full w-full object-cover"
      />

      {!started && (
        <button
          type="button"
          onClick={start}
          aria-label={`Play ${item.name}'s testimonial, ${formatDuration(item.seconds)}`}
          className="group absolute inset-0 block text-left"
        >
          <Image
            src={posterSrc(item.slug)}
            alt=""
            fill
            sizes="(max-width: 1024px) 90vw, 380px"
            className="object-cover transition-[filter] duration-200 ease-out group-hover:brightness-[0.85]"
            priority={priority}
          />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
          {/* Layered play button after Magic UI's Hero Video Dialog on 21st.dev. */}
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid h-28 w-28 scale-90 place-items-center rounded-full bg-orange/15 backdrop-blur-md transition-transform duration-200 ease-out group-hover:scale-100">
              <span className="grid h-20 w-20 place-items-center rounded-full bg-gradient-to-b from-orange/40 to-orange shadow-md transition-transform duration-200 ease-out group-hover:scale-110">
                <PlayIcon className="h-8 w-8 translate-x-0.5 text-white drop-shadow-[0_4px_3px_rgba(0,0,0,0.1)]" />
              </span>
            </span>
          </span>
          <span className="absolute bottom-4 left-4 rounded-full bg-navy/70 px-3 py-1.5 font-display text-sm font-bold text-white backdrop-blur-sm">
            {item.watch ?? `Watch ${item.name}'s story`} &middot; {formatDuration(item.seconds)}
          </span>
        </button>
      )}
    </div>
  );
}
