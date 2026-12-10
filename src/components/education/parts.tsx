import Image from "next/image";
import { StarSolidIcon } from "@/components/icons";

/** Five orange stars. Purely visual: the rating is always written out beside it. */
export function Stars({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span className="flex items-center gap-0.5 text-orange" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <StarSolidIcon key={i} className={className} />
      ))}
    </span>
  );
}

type Cover = { src: string; alt: string };

/**
 * Three course covers from the Skool classroom, fanned like a hand of cards:
 * two tilted behind, one straight in front. They spread a little wider on hover.
 * The covers are the real Classroom images, so what you see is what's inside.
 */
export function CourseDeck({
  back,
  front,
  priority = false,
  className = "",
}: {
  back: [Cover, Cover];
  front: Cover;
  priority?: boolean;
  className?: string;
}) {
  const card =
    "absolute overflow-hidden rounded-2xl border border-white/15 bg-navy-600 shadow-[0_24px_60px_rgba(0,0,0,0.35)] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none";
  const sizes = "(min-width: 1024px) 460px, 86vw";

  return (
    <div className={`group relative mx-auto aspect-[1.32/1] w-full max-w-[560px] ${className}`}>
      <div
        className={`${card} left-0 top-0 aspect-[1.94/1] w-[74%] -rotate-[7deg] group-hover:-translate-x-3 group-hover:-rotate-[10deg]`}
      >
        <Image src={back[0].src} alt={back[0].alt} fill sizes={sizes} className="object-cover" />
      </div>
      <div
        className={`${card} right-0 top-[6%] aspect-[1.94/1] w-[74%] rotate-[6deg] group-hover:translate-x-3 group-hover:rotate-[9deg]`}
      >
        <Image src={back[1].src} alt={back[1].alt} fill sizes={sizes} className="object-cover" />
      </div>
      <div
        className={`${card} bottom-0 left-1/2 aspect-[1.94/1] w-[86%] -translate-x-1/2 shadow-[0_30px_80px_rgba(0,0,0,0.45)] group-hover:-translate-y-1`}
      >
        <Image src={front.src} alt={front.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    </div>
  );
}
