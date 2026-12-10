import type { Metadata } from "next";
import Image from "next/image";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { MobileCta } from "@/components/mobile-cta";
import { CalendlyButton, CalendlyDialog } from "@/components/calendly-button";
import { Reveal } from "@/components/reveal";
import { InlineVideo } from "@/components/testimonials/inline-video";
import { audit, site } from "@/lib/site";
import {
  cardSrc,
  formatDuration,
  posterSrc,
  testimonials,
  testimonialsPage as copy,
  videoSrc,
  type Testimonial,
} from "@/lib/testimonials";

const PATH = "/testimonials";

export const metadata: Metadata = {
  title: copy.metaTitle,
  description: copy.metaDescription,
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    url: `${site.url}${PATH}`,
    title: copy.metaTitle,
    description: copy.metaDescription,
    siteName: `${site.name} | ${site.company}`,
    images: [{ url: "/andres-portrait.jpg", width: 960, height: 1200, alt: site.name }],
  },
};

/** Each video as a VideoObject, so search engines can list and preview them. */
const videoJsonLd = {
  "@context": "https://schema.org",
  "@graph": testimonials.map((t) => ({
    "@type": "VideoObject",
    name: copy.videoName(t.name),
    description: `"${t.quote}" ${t.teaser}`,
    thumbnailUrl: `${site.url}${posterSrc(t.slug)}`,
    contentUrl: `${site.url}${videoSrc(t.slug)}`,
    uploadDate: copy.uploadDate,
    duration: `PT${Math.floor(t.seconds / 60)}M${t.seconds % 60}S`,
  })),
};

const [featured, ...rest] = testimonials;
const totalMinutes = Math.round(testimonials.reduce((sum, t) => sum + t.seconds, 0) / 60);

function Quote({ item, size = "lg" }: { item: Testimonial; size?: "lg" | "xl" }) {
  return (
    <blockquote>
      <p
        className={`font-display font-bold tracking-tighter ${
          size === "xl" ? "text-[1.9rem] leading-[1.12] md:text-[2.6rem]" : "text-[1.6rem] leading-[1.15] md:text-[2.1rem]"
        }`}
      >
        <span aria-hidden="true" className="mr-1 text-orange">
          &ldquo;
        </span>
        {item.quote}
        <span aria-hidden="true" className="text-orange">
          &rdquo;
        </span>
      </p>
    </blockquote>
  );
}

export default function TestimonialsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }} />
      <SiteNav current={PATH} />

      <main id="main">
        {/* Intro and the featured video, on navy so the header reads from the top. */}
        <section id="top" className="relative overflow-hidden bg-navy pt-[72px] text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[720px] rounded-full opacity-[0.18] blur-3xl"
            style={{ background: "radial-gradient(circle,#F28D3D 0%,transparent 65%)" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 bottom-0 h-[480px] w-[680px] rounded-full opacity-[0.16] blur-3xl"
            style={{ background: "radial-gradient(circle,#2B69D8 0%,transparent 65%)" }}
          />

          <div className="container relative pb-20 pt-14 md:pb-28 md:pt-20">
            <Reveal className="max-w-3xl">
              <p className="eyebrow text-gold">{copy.eyebrow}</p>
              <h1 className="mt-4 text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-[4.2rem]">{copy.title}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl">{copy.lede}</p>

              <div className="mt-8 flex items-center gap-4">
                <div className="flex -space-x-3">
                  {testimonials.map((t) => (
                    <Image
                      key={t.slug}
                      src={cardSrc(t.slug)}
                      alt=""
                      width={44}
                      height={44}
                      className="h-11 w-11 rounded-full border-2 border-navy object-cover object-top"
                    />
                  ))}
                </div>
                <p className="font-display text-sm font-semibold text-white/70">
                  {copy.summary(testimonials.length, totalMinutes)}
                </p>
              </div>
            </Reveal>

            <div className="mt-14 grid items-center gap-10 md:mt-16 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-16">
              <Reveal className="mx-auto w-full max-w-[300px] sm:max-w-[380px]">
                <InlineVideo item={featured} priority />
              </Reveal>

              <Reveal delay={100}>
                <p className="eyebrow text-orange">{copy.featuredLabel}</p>
                <div className="mt-5">
                  <Quote item={featured} size="xl" />
                </div>
                {featured.pull && (
                  <p className="mt-6 border-l-[3px] border-orange pl-5 font-display text-lg font-semibold leading-snug text-white/85 md:text-xl">
                    &ldquo;{featured.pull}&rdquo;
                  </p>
                )}
                <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-white/65">{featured.teaser}</p>
                <p className="mt-6 font-display">
                  <span className="text-lg font-bold">{featured.name}</span>
                  <span className="block text-sm font-medium text-white/55">{featured.role}</span>
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Everyone else, one row each, video and words side by side. */}
        <section className="section bg-cream" aria-labelledby="class-title">
          <div className="container">
            <Reveal>
              <p className="eyebrow text-orange-600">{copy.moreLabel}</p>
              <h2 id="class-title" className="headline mt-4 max-w-2xl">
                {copy.moreTitle}
              </h2>
            </Reveal>

            <div className="mt-14 space-y-20 md:mt-20 md:space-y-28">
              {rest.map((t, i) => (
                <article
                  key={t.slug}
                  aria-labelledby={`t-${t.slug}`}
                  className="grid items-center gap-10 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-20"
                >
                  <Reveal className={`mx-auto w-full max-w-[280px] sm:max-w-[340px] ${i % 2 ? "lg:order-2" : ""}`}>
                    <InlineVideo item={t} />
                  </Reveal>

                  <Reveal delay={80} className={i % 2 ? "lg:order-1" : ""}>
                    <Quote item={t} />
                    {t.pull && (
                      <p className="mt-5 border-l-[3px] border-orange pl-5 font-display text-lg font-semibold leading-snug text-navy-400">
                        &ldquo;{t.pull}&rdquo;
                      </p>
                    )}
                    <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-navy-400">{t.teaser}</p>
                    <p className="mt-6 flex items-center gap-4 font-display">
                      <Image
                        src={cardSrc(t.slug)}
                        alt=""
                        width={52}
                        height={52}
                        className="h-[52px] w-[52px] rounded-full object-cover object-top"
                      />
                      <span>
                        <span id={`t-${t.slug}`} className="block text-lg font-bold text-navy">
                          {t.name}
                        </span>
                        <span className="block text-sm font-medium text-navy-300">
                          {t.role} &middot; {formatDuration(t.seconds)}
                        </span>
                      </span>
                    </p>
                  </Reveal>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="closing" className="relative overflow-hidden bg-navy py-20 text-white md:py-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.16] blur-3xl"
            style={{ background: "radial-gradient(circle,#2B69D8 0%,transparent 65%)" }}
          />
          <Reveal className="container relative max-w-3xl text-center">
            <h2 className="headline">{copy.closing.title}</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/70">{copy.closing.lede}</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <CalendlyButton className="btn-primary">{copy.closing.primary}</CalendlyButton>
              <a href={audit.href} className="btn-ghost-dark">
                {copy.closing.secondary}
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      <SiteFooter current={PATH} />
      <MobileCta secondary={{ href: audit.href, label: audit.navLabel }} hideWhileVisible={[]} stopAt="closing" />
      <CalendlyDialog />
    </>
  );
}
