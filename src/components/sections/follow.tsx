import Image from "next/image";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/reveal";
import { ArrowUpRightIcon, InstagramIcon, LinkedInIcon } from "@/components/icons";
import { follow, site } from "@/lib/site";

type Account = (typeof follow.accounts)[number];

/** Each network's own logo colors, used only on its small badge. */
const BADGES: Record<Account["key"], { Icon: typeof LinkedInIcon; style: CSSProperties }> = {
  linkedin: { Icon: LinkedInIcon, style: { background: "#0A66C2" } },
  instagram: {
    Icon: InstagramIcon,
    style: { background: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285AEB 90%)" },
  },
};

/**
 * One profile as a tall photo card that fades into its name, handle, a line on
 * what gets posted there, and a full-width follow button. Ported from the
 * Profile Card on 21st.dev (isaiahbjork), without its follower counts, in the
 * site's colors and with CSS instead of an animation library. The whole card is
 * the link.
 */
function FollowCard({ account }: { account: Account }) {
  const { Icon, style } = BADGES[account.key];
  return (
    <a
      href={account.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${account.cta}, ${account.handle} (opens in a new tab)`}
      className="group relative block aspect-[4/5] overflow-hidden rounded-3xl border border-white/12 bg-navy-600 shadow-[0_24px_60px_rgba(0,0,0,0.35)] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_32px_70px_rgba(0,0,0,0.45)] motion-reduce:transition-none motion-reduce:hover:transform-none"
    >
      <Image
        src={account.image}
        alt=""
        fill
        sizes="(max-width: 640px) 90vw, 380px"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
      />

      {/* Layered fade into navy, so the text reads without a hard edge. */}
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy via-navy/25 via-50% to-transparent" />
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy/90 via-navy/50 to-transparent backdrop-blur-[2px] [mask-image:linear-gradient(to_top,black_55%,transparent)]"
      />

      <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/90 py-1.5 pl-1.5 pr-3.5 text-navy shadow-soft backdrop-blur">
        <span className="grid h-7 w-7 place-items-center rounded-full text-white" style={style}>
          <Icon className="h-4 w-4" />
        </span>
        <span className="font-display text-[13px] font-bold">{account.network}</span>
      </span>

      <span className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <span className="block font-display text-2xl font-bold tracking-tighter text-white">{site.name}</span>
        <span className="mt-0.5 block font-display text-sm font-semibold text-orange-300">{account.handle}</span>
        <span className="mt-2.5 block text-[15px] leading-relaxed text-white/75">{account.blurb}</span>
        <span className="mt-5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-white font-display text-[15px] font-bold text-navy shadow-soft transition-colors duration-200 group-hover:bg-orange">
          {account.cta}
          <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </span>
    </a>
  );
}

export function Follow() {
  return (
    <section id="follow" className="section relative overflow-hidden bg-navy text-white" aria-labelledby="follow-title">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 h-[520px] w-[720px] rounded-full opacity-[0.16] blur-3xl"
        style={{ background: "radial-gradient(circle,#2B69D8 0%,transparent 65%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-[520px] w-[720px] rounded-full opacity-[0.16] blur-3xl"
        style={{ background: "radial-gradient(circle,#F28D3D 0%,transparent 65%)" }}
      />

      <div className="container relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-gold">{follow.eyebrow}</p>
          <h2 id="follow-title" className="headline mt-4">
            {follow.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/70 md:text-xl">{follow.lede}</p>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-sm gap-6 sm:max-w-3xl sm:grid-cols-2 md:mt-14 lg:gap-8">
          {follow.accounts.map((account, i) => (
            <Reveal key={account.key} delay={i * 120}>
              <FollowCard account={account} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
