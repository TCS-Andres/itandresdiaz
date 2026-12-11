import type { Metadata } from "next";
import Image from "next/image";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { MobileCta } from "@/components/mobile-cta";
import { CalendlyButton, CalendlyDialog } from "@/components/calendly-button";
import { Reveal } from "@/components/reveal";
import { FaqList } from "@/components/faq-list";
import { Testimonials } from "@/components/sections/testimonials";
import { CourseDeck, Stars } from "@/components/education/parts";
import { ReviewWall } from "@/components/education/review-wall";
import { PriceCard } from "@/components/education/price-card";
import {
  ArrowRightIcon,
  BookOpenIcon,
  CheckIcon,
  CopyIcon,
  MonitorIcon,
  TargetIcon,
  UsersIcon,
  ZapIcon,
} from "@/components/icons";
import { site } from "@/lib/site";
import {
  closing,
  coach,
  faqs,
  forWho,
  hero,
  included,
  inside,
  join,
  meta,
  offerState,
  PATH,
  reviews,
  SKOOL_URL,
  stats,
  steps,
} from "@/lib/education";

/**
 * Rebuilt at most once an hour, so the founding price and the kickoff call
 * come off the page on their own once their dates pass.
 */
export const revalidate = 3600;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    url: `${site.url}${PATH}`,
    title: meta.title,
    description: meta.description,
    siteName: `${site.name} | ${site.company}`,
    images: [meta.image],
  },
  twitter: {
    card: "summary_large_image",
    title: meta.title,
    description: meta.description,
    images: [meta.image.url],
  },
};

const INCLUDED_ICONS = {
  calls: MonitorIcon,
  courses: BookOpenIcon,
  challenge: TargetIcon,
  prompts: CopyIcon,
  skills: ZapIcon,
  community: UsersIcon,
} as const;

export default function EducationPage() {
  const offer = offerState();
  const faqItems = faqs(offer);
  const { challenge } = inside;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <SiteNav current={PATH} cta={{ href: SKOOL_URL, label: "Start free trial" }} />

      <main id="main">
        {/* Hero */}
        <section id="top" className="relative overflow-hidden bg-navy pt-[72px] text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_70%_60%_at_35%_45%,#000_20%,transparent_75%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-0 h-[680px] w-[680px] rounded-full opacity-[0.22] blur-3xl"
            style={{ background: "radial-gradient(circle,#F28D3D 0%,transparent 68%)" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-52 top-40 h-[520px] w-[520px] rounded-full opacity-[0.16] blur-3xl"
            style={{ background: "radial-gradient(circle,#2B69D8 0%,transparent 68%)" }}
          />

          <div className="container relative grid items-center gap-14 py-16 md:py-24 lg:grid-cols-[1fr_1fr] lg:gap-12 lg:py-28">
            <div>
              <p className="eyebrow inline-flex items-start gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-orange">
                <span className="relative mt-[5px] flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-orange" />
                </span>
                {hero.eyebrow}
              </p>

              <h1 className="mt-7 text-[3rem] leading-[1.03] sm:text-6xl lg:text-[4.3rem]">
                {hero.headline.before}
                <span className="ink" style={{ animationDelay: "350ms" }}>
                  {hero.headline.ink}
                </span>
                {hero.headline.after}
              </h1>

              <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/70">{hero.lede}</p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href={SKOOL_URL} className="btn-primary group w-full sm:w-auto">
                  {hero.primary}
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
                <a href="#inside" className="btn-ghost-dark w-full sm:w-auto">
                  {hero.secondary}
                </a>
              </div>

              <div className="mt-8 flex flex-col gap-3 text-[15px] sm:flex-row sm:items-center sm:gap-6">
                <a href="#reviews" className="flex items-center gap-3 transition-opacity hover:opacity-80">
                  <Stars />
                  <span>
                    <span className="font-display font-bold">{hero.rating}</span>{" "}
                    <span className="text-white/60">{hero.ratingNote}</span>
                  </span>
                </a>
              </div>
              <p className="mt-3 flex items-center gap-2.5 text-[15px] text-white/60">
                <CheckIcon className="h-4 w-4 shrink-0 text-orange" />
                {hero.price(offer)}
              </p>
            </div>

            <CourseDeck
              priority
              back={[
                { src: "/education/master-brain.jpg", alt: "Course cover: Your Master Brain" },
                { src: "/education/sales-agent.jpg", alt: "Course cover: Your AI Sales Agent" },
              ]}
              front={{ src: "/education/cover.jpg", alt: "Andres Diaz: zero to hero with AI" }}
            />
          </div>
        </section>

        {/* Numbers */}
        <section aria-label="At a glance" className="border-b border-line bg-white">
          <dl className="container grid grid-cols-2 gap-y-8 py-10 md:grid-cols-4 md:py-12">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-display text-4xl font-bold tracking-tighter text-navy md:text-5xl">
                    {stat.value}
                  </span>
                  <span aria-hidden="true" className="mt-1 block text-[15px] text-navy-400">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Who it's for */}
        <section id="for" className="section bg-cream" aria-labelledby="for-title">
          <div className="container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow text-orange-600">{forWho.eyebrow}</p>
              <h2 id="for-title" className="headline mt-4">
                {forWho.title}
              </h2>
              <p className="lede mt-5">{forWho.lede}</p>
              <p className="mt-8 border-l-[3px] border-orange pl-5 font-display text-xl font-bold leading-snug tracking-tighter md:text-2xl">
                {forWho.promise}
              </p>
            </Reveal>
            <div className="flex flex-col gap-4">
              {forWho.points.map((point, i) => (
                <Reveal key={point.title} delay={i * 80}>
                  <div className="card flex gap-5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-navy text-orange">
                      <CheckIcon className="h-[18px] w-[18px]" />
                    </span>
                    <div>
                      <h3 className="text-xl">{point.title}</h3>
                      <p className="mt-1.5 leading-relaxed text-navy-400">{point.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* What you'll learn */}
        <section id="inside" className="section bg-white" aria-labelledby="inside-title">
          <div className="container">
            <Reveal className="max-w-2xl">
              <p className="eyebrow text-orange-600">{inside.eyebrow}</p>
              <h2 id="inside-title" className="headline mt-4">
                {inside.title}
              </h2>
              <p className="lede mt-5">{inside.lede}</p>
            </Reveal>

            {/* The challenge, featured */}
            <Reveal className="mt-14">
              <article className="overflow-hidden rounded-3xl bg-navy text-white shadow-elevated">
                <div className="grid items-center lg:grid-cols-[1.05fr_1fr]">
                  <div className="p-4 pb-0 md:p-6 md:pb-0 lg:p-7 lg:pr-0">
                    <div className="relative aspect-[1.94/1] overflow-hidden rounded-2xl border border-white/10">
                      <Image
                        src={challenge.image}
                        alt="Course cover: Zero to Hero, the 90-day challenge"
                        fill
                        sizes="(min-width: 1024px) 560px, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="p-7 md:p-10">
                    <p className="eyebrow inline-flex rounded-full bg-orange px-3 py-1.5 text-navy">{challenge.tag}</p>
                    <h3 className="mt-5 text-[1.9rem] leading-tight md:text-[2.3rem]">{challenge.title}</h3>
                    <p className="mt-4 leading-relaxed text-white/70">{challenge.body}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {challenge.meta.map((m) => (
                        <li
                          key={m}
                          className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[13px] font-medium text-white/80"
                        >
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="grid gap-px border-t border-white/10 bg-white/10 md:grid-cols-3">
                  {challenge.phases.map((phase) => (
                    <div key={phase.days} className="bg-navy p-7 md:p-8">
                      <p className="eyebrow text-gold">{phase.days}</p>
                      <h4 className="mt-2 text-lg">{phase.title}</h4>
                      <ol className="mt-4 flex flex-col gap-2.5">
                        {phase.weeks.map((week) => (
                          <li key={week} className="flex items-start gap-2.5 text-[15px] leading-snug text-white/70">
                            <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                            {week}
                          </li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>
                <p className="border-t border-white/10 px-7 py-5 text-center font-display text-[15px] font-semibold text-white/80 md:px-8">
                  {challenge.finish}
                </p>
              </article>
            </Reveal>

            {/* Levels */}
            <Reveal className="mt-20">
              <h3 className="text-[1.75rem] md:text-[2.1rem]">{inside.levelsTitle}</h3>
            </Reveal>
            <ol className="relative mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-5 lg:gap-5">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 top-[27px] hidden h-[2px] bg-gradient-to-r from-orange via-gold to-sky lg:block"
              />
              {inside.levels.map((lvl, i) => (
                <Reveal as="li" key={lvl.level} delay={i * 70} className="relative">
                  <span className="relative grid h-14 w-14 place-items-center rounded-full border-4 border-white bg-navy font-display text-lg font-bold text-orange shadow-soft">
                    {i}
                  </span>
                  <p className="eyebrow mt-4 text-navy-300">{lvl.level}</p>
                  <h4 className="mt-1 text-lg">{lvl.title}</h4>
                  <p className="mt-2 text-[15px] leading-relaxed text-navy-400">{lvl.body}</p>
                </Reveal>
              ))}
            </ol>

            {/* Builds */}
            <Reveal className="mt-20">
              <h3 className="text-[1.75rem] md:text-[2.1rem]">{inside.buildsTitle}</h3>
            </Reveal>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {inside.builds.map((build, i) => (
                <Reveal key={build.title} delay={(i % 3) * 90}>
                  <article className="group h-full overflow-hidden rounded-3xl border border-line bg-cream shadow-soft transition-shadow duration-300 hover:shadow-elevated">
                    <div className="relative aspect-[1.94/1] overflow-hidden">
                      <Image
                        src={build.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 380px, (min-width: 768px) 540px, 100vw"
                        className="object-cover transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-7">
                      <h4 className="text-balance text-[1.35rem]">{build.title}</h4>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {build.tags.map((tag) => (
                          <li key={tag} className="rounded-full bg-navy/[0.06] px-3 py-1 text-[13px] font-semibold text-navy-400">
                            {tag}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-4 leading-relaxed text-navy-400">{build.body}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* What you get */}
        <section id="get" className="section relative overflow-hidden bg-navy text-white" aria-labelledby="get-title">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-48 -top-24 h-[560px] w-[560px] rounded-full opacity-[0.16] blur-3xl"
            style={{ background: "radial-gradient(circle,#F28D3D 0%,transparent 68%)" }}
          />
          <div className="container relative">
            <Reveal className="max-w-2xl">
              <p className="eyebrow text-gold">{included.eyebrow}</p>
              <h2 id="get-title" className="headline mt-4">
                {included.title}
              </h2>
            </Reveal>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {included.items.map((item, i) => {
                const Icon = INCLUDED_ICONS[item.key as keyof typeof INCLUDED_ICONS];
                return (
                  <Reveal key={item.key} delay={(i % 3) * 80}>
                    <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.07]">
                      <span className="brand-tile grid h-12 w-12 place-items-center rounded-xl text-white">
                        <Icon className="h-[22px] w-[22px]" />
                      </span>
                      <h3 className="mt-5 text-xl">{item.title}</h3>
                      <p className="mt-2 leading-relaxed text-white/65">{item.body}</p>
                      {offer.founding && "foundingNote" in item && item.foundingNote && (
                        <p className="mt-3 text-[14px] font-medium text-orange">{item.foundingNote}</p>
                      )}
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal className="mt-12">
              <div className="grid items-center gap-8 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] p-6 md:grid-cols-[0.9fr_1.1fr] md:p-8">
                <div className="relative aspect-[1.94/1] overflow-hidden rounded-2xl">
                  <Image
                    src="/education/live-calls.jpg"
                    alt="Live calls and replays, 1st and 3rd Tuesday at 7 PM ET"
                    fill
                    sizes="(min-width: 768px) 480px, 100vw"
                    className="object-cover"
                  />
                </div>
                <p className="font-display text-xl font-bold leading-snug tracking-tighter md:text-[1.7rem]">
                  {included.value}
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="section bg-white" aria-labelledby="reviews-title">
          <div className="container">
            <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              <Reveal>
                <p className="eyebrow text-orange-600">{reviews.eyebrow}</p>
                <h2 id="reviews-title" className="headline mt-4">
                  {reviews.title}
                </h2>
                <p className="lede mt-5 max-w-2xl">{reviews.lede}</p>
              </Reveal>
              <Reveal delay={100}>
                <div className="flex items-center gap-6 rounded-3xl border border-line bg-cream p-7 shadow-soft">
                  <p className="font-display text-[4rem] font-bold leading-none tracking-tightest">{reviews.average}</p>
                  <div>
                    <Stars className="h-5 w-5" />
                    <p className="mt-2 text-[15px] leading-snug text-navy-400">
                      <span className="font-bold text-navy">out of 5</span> from {reviews.count} five-star
                      ratings at my last workshop.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="mt-14">
              <ReviewWall items={reviews.items} source={reviews.source} />
            </div>
          </div>
        </section>

        {/* Video testimonials, the same carousel as the home page */}
        <Testimonials />

        {/* Your coach */}
        <section id="coach" className="section bg-white" aria-labelledby="coach-title">
          <div className="container grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <Reveal className="mx-auto w-full max-w-[400px]">
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -inset-3 -rotate-3 rounded-[2rem] bg-brand-gradient opacity-90"
                />
                <Image
                  src={coach.image}
                  alt="Andres Diaz"
                  width={960}
                  height={1200}
                  sizes="(min-width: 1024px) 400px, 80vw"
                  className="relative rounded-3xl object-cover shadow-elevated"
                />
              </div>
            </Reveal>
            <Reveal delay={100}>
              <p className="eyebrow text-orange-600">{coach.eyebrow}</p>
              <h2 id="coach-title" className="headline mt-4">
                {coach.title}
              </h2>
              {coach.body.map((para) => (
                <p key={para} className="lede mt-5">
                  {para}
                </p>
              ))}
              <figure className="mt-9 rounded-2xl border border-line bg-cream p-7">
                <blockquote className="font-display text-xl font-bold leading-snug tracking-tighter md:text-2xl">
                  &ldquo;{coach.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-4 text-[15px]">
                  <span className="font-display font-bold">{coach.quoteBy}</span>
                  <span className="text-navy-300"> &middot; {coach.quoteRole}</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="section bg-cream" aria-labelledby="how-title">
          <div className="container">
            <Reveal className="max-w-2xl">
              <p className="eyebrow text-orange-600">{steps.eyebrow}</p>
              <h2 id="how-title" className="headline mt-4">
                {steps.title}
              </h2>
            </Reveal>
            <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {steps.items.map((step, i) => (
                <Reveal as="li" key={step.title} delay={i * 80}>
                  <div className="card h-full">
                    <span className="font-display text-sm font-bold text-orange-600">Step {i + 1}</span>
                    <h3 className="mt-2 text-xl">{step.title}</h3>
                    <p className="mt-2 leading-relaxed text-navy-400">{step.body}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* Join */}
        <section id="join" className="section relative overflow-hidden bg-navy text-white" aria-labelledby="join-title">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 top-1/3 h-[520px] w-[620px] rounded-full opacity-[0.18] blur-3xl"
            style={{ background: "radial-gradient(circle,#2B69D8 0%,transparent 65%)" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 bottom-0 h-[520px] w-[620px] rounded-full opacity-[0.16] blur-3xl"
            style={{ background: "radial-gradient(circle,#F28D3D 0%,transparent 65%)" }}
          />
          <div className="container relative grid items-center gap-14 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow text-gold">{join.eyebrow}</p>
              <h2 id="join-title" className="headline mt-4">
                {join.title(offer)}
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/70">{join.lede(offer)}</p>
              <p className="mt-8 max-w-lg border-l-[3px] border-orange pl-5 leading-relaxed text-white/80">
                {included.value}
              </p>
              <a href="#reviews" className="mt-8 inline-flex items-center gap-3 text-[15px] transition-opacity hover:opacity-80">
                <Stars />
                <span>
                  <span className="font-display font-bold">{hero.rating}</span>{" "}
                  <span className="text-white/60">{hero.ratingNote}</span>
                </span>
              </a>
            </Reveal>
            <Reveal delay={100}>
              <PriceCard offer={offer} />
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section bg-white" aria-labelledby="faq-title">
          <div className="container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow text-orange-600">FAQ</p>
              <h2 id="faq-title" className="headline mt-4">
                Questions, answered.
              </h2>
              <p className="lede mt-5">
                Anything else? Email me at{" "}
                <a href={`mailto:${site.email}`} className="font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4">
                  {site.email}
                </a>
                .
              </p>
            </Reveal>
            <FaqList items={faqItems} />
          </div>
        </section>

        {/* Closing */}
        <section id="closing" className="relative overflow-hidden bg-navy py-20 text-white md:py-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.18] blur-3xl"
            style={{ background: "radial-gradient(circle,#F28D3D 0%,transparent 65%)" }}
          />
          <Reveal className="container relative max-w-3xl text-center">
            <h2 className="headline">{closing.title}</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/70">{closing.lede}</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a href={SKOOL_URL} className="btn-primary group">
                {closing.primary}
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <CalendlyButton className="btn-ghost-dark">{closing.secondary}</CalendlyButton>
            </div>
            <p className="mt-6 text-[15px] text-white/55">{hero.price(offer)}</p>
          </Reveal>
        </section>
      </main>

      <SiteFooter current={PATH} />
      <MobileCta
        primary={{ href: SKOOL_URL, label: "Start free trial" }}
        secondary={{ href: "#inside", label: "What's inside" }}
        hideWhileVisible={["join"]}
        stopAt="closing"
      />
      <CalendlyDialog />
    </>
  );
}
