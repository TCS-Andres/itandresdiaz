import type { Metadata } from "next";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { MobileCta } from "@/components/mobile-cta";
import { CalendlyButton, CalendlyDialog } from "@/components/calendly-button";
import { Reveal } from "@/components/reveal";
import { Paths } from "@/components/sections/paths";
import { Testimonials } from "@/components/sections/testimonials";
import { Contact } from "@/components/sections/contact";
import { ServiceCard, ServiceIcon } from "@/components/services/parts";
import { ArrowRightIcon } from "@/components/icons";
import { audit, site } from "@/lib/site";
import { categories, overview, serviceLinks, servicesIn, SERVICES_PATH, type IconKey } from "@/lib/services";

export const metadata: Metadata = {
  title: overview.meta.title,
  description: overview.meta.description,
  alternates: { canonical: SERVICES_PATH },
  openGraph: {
    type: "website",
    url: `${site.url}${SERVICES_PATH}`,
    title: overview.meta.title,
    description: overview.meta.description,
    siteName: `${site.name} | ${site.company}`,
    images: [{ url: "/andres-portrait.jpg", width: 960, height: 1200, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: overview.meta.title,
    description: overview.meta.description,
    images: ["/andres-portrait.jpg"],
  },
};

/** One icon per group, for the hero tiles. */
const CATEGORY_ICONS: Record<string, IconKey> = {
  strategy: "target",
  ai: "bot",
  marketing: "megaphone",
  education: "users",
};

const listJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Services from Andres Diaz, The Creative Strategist",
  itemListElement: serviceLinks.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: s.name,
    url: `${site.url}${s.href}`,
  })),
};

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listJsonLd) }} />
      <SiteNav current={SERVICES_PATH} />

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

          <div className="container relative grid items-center gap-14 py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-28">
            <div>
              <p className="eyebrow inline-flex rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-orange">
                {overview.hero.eyebrow}
              </p>
              <h1 className="mt-7 text-[3rem] leading-[1.03] sm:text-6xl lg:text-[4.3rem]">
                {overview.hero.title.before}
                <span className="ink" style={{ animationDelay: "350ms" }}>
                  {overview.hero.title.ink}
                </span>
                {overview.hero.title.after}
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/70">{overview.hero.lede}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <CalendlyButton className="btn-primary group w-full sm:w-auto">
                  Book a call with me
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </CalendlyButton>
                <a href={audit.href} className="btn-ghost-dark w-full sm:w-auto">
                  {audit.heroLabel}
                </a>
              </div>
            </div>

            {/* The four groups, as jump links */}
            <nav aria-label="Service groups" className="grid grid-cols-2 gap-3 sm:gap-4">
              {categories.map((c) => (
                <a
                  key={c.key}
                  href={`#${c.key}`}
                  className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.05] p-4 transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.09] sm:p-6"
                >
                  <span className="brand-tile grid h-11 w-11 place-items-center rounded-xl text-white">
                    <ServiceIcon icon={CATEGORY_ICONS[c.key]} />
                  </span>
                  <span className="mt-5 font-display text-sm font-bold text-white/40">{c.number}</span>
                  <span className="mt-1 hyphens-auto font-display text-base font-bold leading-tight sm:text-xl">{c.label}</span>
                  <span className="mt-1.5 text-[14px] leading-snug text-white/60 sm:text-[15px]">{c.tagline}</span>
                  <span className="mt-4 text-[14px] font-semibold text-orange">
                    {servicesIn(c.key).length} services
                    <span aria-hidden="true" className="ml-1.5 inline-block transition-transform group-hover:translate-y-0.5">
                      &darr;
                    </span>
                  </span>
                </a>
              ))}
            </nav>
          </div>
        </section>

        {/* One section per group */}
        {categories.map((c, i) => (
          <section
            key={c.key}
            id={c.key}
            className={`section scroll-mt-16 ${i % 2 === 0 ? "bg-cream" : "bg-white"}`}
            aria-labelledby={`${c.key}-title`}
          >
            <div className="container grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
              <Reveal className="lg:sticky lg:top-28 lg:self-start">
                <p className="font-display text-5xl font-bold text-navy-100">{c.number}</p>
                <p className="eyebrow mt-4 text-orange-600">{c.tagline}</p>
                <h2 id={`${c.key}-title`} className="headline mt-3">
                  {c.label}
                </h2>
                <p className="lede mt-5">{c.lede}</p>
              </Reveal>
              <div className="grid gap-5 sm:grid-cols-2">
                {servicesIn(c.key).map((s, j) => (
                  <Reveal key={s.slug} delay={(j % 2) * 90}>
                    <ServiceCard service={s} />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        ))}

        {/* Not sure where to start */}
        <section className="relative overflow-hidden bg-navy py-16 text-white md:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.16] blur-3xl"
            style={{ background: "radial-gradient(circle,#F28D3D 0%,transparent 65%)" }}
          />
          <Reveal className="container relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow text-gold">{overview.unsure.eyebrow}</p>
              <h2 className="mt-3 text-[1.9rem] leading-tight md:text-[2.4rem]">{overview.unsure.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-white/70">{overview.unsure.lede}</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:shrink-0">
              <a href={audit.href} className="btn-primary w-full sm:w-auto">
                {audit.heroLabel}
              </a>
              <CalendlyButton className="btn-ghost-dark w-full sm:w-auto">Book a call</CalendlyButton>
            </div>
          </Reveal>
        </section>

        <Paths />
        <Testimonials />
        <Contact />
      </main>

      <SiteFooter current={SERVICES_PATH} />
      <MobileCta secondary={{ href: audit.href, label: "Free audit" }} hideWhileVisible={[]} />
      <CalendlyDialog />
    </>
  );
}
