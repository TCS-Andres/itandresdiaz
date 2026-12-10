"use client";

import { useCallback, useRef, useState } from "react";
import { XIcon } from "@/components/icons";
import { posterSrc, videoSrc, type Testimonial } from "@/lib/testimonials";

/**
 * One modal player shared by every testimonial card on a page.
 *
 * `open` must run inside the click handler: iPhones only allow a video with
 * sound to start from a direct tap, so the source is set and `play()` is called
 * right there rather than from an effect after the next render. The <video>
 * stays mounted for the same reason, and is emptied on close so playback stops
 * and nothing keeps downloading.
 */
export function useVideoDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [item, setItem] = useState<Testimonial | null>(null);

  const open = useCallback((next: Testimonial) => {
    const d = dialog.current;
    const v = video.current;
    if (!d || !v) return;
    setItem(next);
    v.poster = posterSrc(next.slug);
    v.src = videoSrc(next.slug);
    d.showModal();
    // If the browser still refuses, the controls are on screen to start it.
    v.play().catch(() => {});
  }, []);

  const onClose = useCallback(() => {
    const v = video.current;
    if (v) {
      v.pause();
      v.removeAttribute("src");
      v.load();
    }
    setItem(null);
  }, []);

  const element = (
    <dialog
      ref={dialog}
      onClose={onClose}
      // A click on the dimmed area around the player lands on the dialog itself.
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      aria-label={item ? `${item.name}'s testimonial` : "Testimonial video"}
      className="m-auto max-h-none max-w-none overflow-visible bg-transparent p-0 backdrop:bg-navy/80 backdrop:backdrop-blur-md backdrop:animate-fade-in motion-reduce:backdrop:animate-none"
    >
      {/* Look and entrance after Magic UI's Hero Video Dialog on 21st.dev. Opening the
          dialog takes it out of display:none, which restarts the pop-in each time. */}
      <div className="flex animate-pop-in flex-col items-center gap-3 p-4 motion-reduce:animate-none">
        <div className="flex w-full justify-end">
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Close video"
            className="grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/30 backdrop-blur-md transition-colors hover:bg-white/25"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        <video
          ref={video}
          controls
          playsInline
          preload="none"
          className="aspect-[9/16] h-[min(74vh,calc((100vw-2rem)*16/9))] w-auto rounded-2xl border-2 border-white bg-navy shadow-elevated"
        />

        {item && (
          <p className="text-center font-display text-white">
            <span className="text-lg font-bold">{item.name}</span>
            <span className="mt-0.5 block text-sm font-medium text-white/60">{item.role}</span>
          </p>
        )}
      </div>
    </dialog>
  );

  return { open, element };
}
