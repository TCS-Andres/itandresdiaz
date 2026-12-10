import { ArrowRightIcon, CheckIcon } from "@/components/icons";
import { join, pricing, SKOOL_URL, type Offer } from "@/lib/education";

/**
 * One plan, one card. Layout after the Single Plan Pricing Card (ln-dev7,
 * pricing-17) on 21st.dev: name, price with the regular price struck through
 * while the founding price is open, the join button, then what's included.
 */
export function PriceCard({ offer }: { offer: Offer }) {
  const price = offer.founding ? pricing.founding : pricing.regular;

  return (
    <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-white text-navy shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-warm-gradient" />

      <div className="border-b border-line px-7 pb-7 pt-9 text-center sm:px-9">
        <span className="inline-flex items-center rounded-full border border-line bg-cream px-3 py-1 font-display text-[11px] font-bold uppercase tracking-[0.16em] text-navy-400">
          {join.badge}
        </span>
        <h3 className="mt-5 text-[1.7rem] leading-tight">{join.planName}</h3>
        <p className="mt-2 text-[15px] text-navy-400">{join.priceNote(offer)}</p>
      </div>

      <div className="px-7 py-8 sm:px-9">
        <p className="flex items-baseline justify-center gap-3">
          <span className="font-display text-[4.2rem] font-bold leading-none tracking-tightest tabular-nums">${price}</span>
          <span className="flex flex-col text-left text-sm leading-tight">
            {offer.founding && (
              <span className="font-semibold text-navy-300 line-through decoration-orange decoration-2">
                <span className="sr-only">Regular price </span>${pricing.regular}
              </span>
            )}
            <span className="text-navy-400">per month</span>
          </span>
        </p>

        <a href={SKOOL_URL} className="btn-primary group mt-7 w-full">
          {join.cta}
          <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </a>

        <p className="mt-4 flex items-center justify-center gap-5 text-[13px] font-medium text-navy-400">
          {join.badges.map((badge) => (
            <span key={badge} className="flex items-center gap-1.5">
              <CheckIcon className="h-3.5 w-3.5 text-orange-600" />
              {badge}
            </span>
          ))}
        </p>
      </div>

      <div className="border-t border-line bg-cream/60 px-7 py-7 sm:px-9">
        <p className="eyebrow text-navy-300">{join.includesLabel}</p>
        <ul className="mt-4 flex flex-col gap-3">
          {join.includes(offer).map((line) => (
            <li key={line} className="flex items-start gap-3 text-[15px] leading-snug">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-orange/15 text-orange-600">
                <CheckIcon className="h-3 w-3" />
              </span>
              {line}
            </li>
          ))}
        </ul>
      </div>

      <p className="border-t border-line px-7 py-4 text-center text-[13px] text-navy-300">{join.footer(offer)}</p>
    </div>
  );
}
