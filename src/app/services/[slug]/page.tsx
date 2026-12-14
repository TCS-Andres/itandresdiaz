import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { MobileCta } from "@/components/mobile-cta";
import { CalendlyButton, CalendlyDialog } from "@/components/calendly-button";
import { InterestLink } from "@/components/interest-link";
import { Reveal } from "@/components/reveal";
import { FaqList } from "@/components/faq-list";
import { Contact } from "@/components/sections/contact";
import { ServiceCard, ServiceIcon } from "@/components/services/parts";
import { ArrowRightIcon, CheckIcon, XIcon } from "@/components/icons";
import { site } from "@/lib/site";
import { testimonials, cardSrc } from "@/lib/testimonials";
import {
  categoryOf,
  findServiceLink,
  findServicePage,
  servicePages,
  SERVICES_PATH,
  type ServicePage,
} from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

/** Only the services listed in lib/services.ts exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = findServicePage(slug);
  if (!service) return {};
  const image = service.image
    ? { url: service.image.src, width: 1600, height: 1200, alt: service.image.alt }
    : { url: "/andres-portrait.jpg", width: 960, height: 1200, alt: site.name };
  return {
    title: service.meta.title,
    description: service.meta.description,
    alternates: { canonical: service.href },
    openGraph: {
      type: "website",
      url: `${site.url}${service.href}`,
      title: service.meta.title,
      description: service.meta.description,
      siteName: `${site.name} | ${site.company}`,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: service.meta.title,
      description: service.meta.description,
      images: [image.url],
    },
  };
}

function jsonLd(service: ServicePage) {
  const category = categoryOf(service.category);
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.name,
      serviceType: category.label,
      description: service.meta.description,
      url: `${site.url}${service.href}`,
      areaServed: "United States",
      availableLanguage: ["English", "Spanish"],
      provider: {
        "@type": "ProfessionalService",
        name: `${site.name}, ${site.company}`,
        url: site.url,
        founder: { "@type": "Person", name: site.name, jobTitle: site.role },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}${SERVICES_PATH}` },
        { "@type": "ListItem", position: 3, name: service.name, item: `${site.url}${service.href}` },
      ],
    },
  ];
}

/** The page's main call to action: the booking calendar, or the form below with this service picked. */
function PrimaryCta({ service, className }: { service: ServicePage; className: string }) {
  const label = (
    <>
      {service.hero.cta.label}
      <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
    </>
  );
  return service.hero.cta.kind === "call" ? (
    <CalendlyButton className={`group ${className}`}>{label}</CalendlyButton>
  ) : (
    <InterestLink interest={service.interest} className={`group ${className}`}>
      {label}
    </InterestLink>
  );
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = findServicePage(slug);
  if (!service) notFound();

  const category = categoryOf(service.category);
  const related = service.related.map(findServiceLink).filter((s) => s !== undefined);
  const quotes = (service.proof?.quotes ?? [])
    .map(({ slug: who, line }) => {
      const t = testimonials.find((x) => x.slug === who);
      return t ? { ...t, text: line === "pull" && t.pull ? t.pull : t.quote } : null;
    })
    .filter((q) => q !== null);
  const contactCta = service.hero.cta.kind === "contact";

  return (
    <>
      {jsonLd(service).map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      ))}
      <SiteNav current={service.href} />

      <main id="main">
        {/* Hero */}
        <section id="top" className="relative overflow-hidden bg-navy pt-[72px] text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_70%_60%_at_35%_45%,#000_20%,transparent_75%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-0 h-[640px] w-[640px] rounded-full opacity-[0.2] blur-3xl"
            style={{ background: "radial-gradient(circle,#F28D3D 0%,transparent 68%)" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-52 top-48 h-[480px] w-[480px] rounded-full opacity-[0.14] blur-3xl"
            style={{ background: "radial-gradient(circle,#2B69D8 0%,transparent 68%)" }}
          />

          <div className="container relative grid items-center gap-14 pb-20 pt-10 md:pb-24 md:pt-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:pb-28">
            <div>
              <nav aria-label="Breadcrumb" className="text-[14px] text-white/55">
                <ol className="flex flex-wrap items-center gap-2">
                  <li>
                    <a href={SERVICES_PATH} className="transition-colors hover:text-orange">
                      Services
                    </a>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li>
                    <a href={`${SERVICES_PATH}#${category.key}`} className="transition-colors hover:text-orange">
                      {category.label}
                    </a>
                  </li>
                </ol>
              </nav>

              <p className="eyebrow mt-8 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-orange">
                <ServiceIcon icon={service.icon} className="h-4 w-4" />
                {service.hero.eyebrow}
              </p>

              <h1 className="mt-7 text-balance text-[2.75rem] leading-[1.04] sm:text-6xl lg:text-[4rem]">
                {service.hero.title.before}
                <span className="ink" style={{ animationDelay: "350ms" }}>
                  {service.hero.title.ink}
                </span>
                {service.hero.title.after}
              </h1>

              <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/70">{service.hero.lede}</p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <PrimaryCta service={service} className="btn-primary w-full sm:w-auto" />
                {contactCta ? (
                  <CalendlyButton className="btn-ghost-dark w-full sm:w-auto">Book a call instead</CalendlyButton>
                ) : (
                  <a href="#included" className="btn-ghost-dark w-full sm:w-auto">
                    See what&apos;s included
                  </a>
                )}
              </div>
            </div>

            {service.image ? (
              <div className="relative mx-auto w-full max-w-[560px] lg:mr-0">
                {/* The caption sits on the photo, top right, so the card below never covers it. */}
                <figure className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 520px, 92vw"
                    className="object-cover"
                  />
                  <figcaption className="absolute right-3 top-3 max-w-[calc(100%-1.5rem)] rounded-xl bg-navy/75 px-3 py-1.5 text-[13px] leading-snug text-white/85 backdrop-blur-sm">
                    {service.image.caption}
                  </figcaption>
                </figure>
                <div className="mt-5 rounded-2xl bg-white p-5 text-navy shadow-elevated lg:absolute lg:-bottom-10 lg:-left-10 lg:mt-0 lg:w-[290px]">
                  <p className="eyebrow text-orange-600">You walk away with</p>
                  <ul className="mt-3 space-y-2">
                    {service.glance.map((g) => (
                      <li key={g} className="flex items-start gap-2.5 text-[15px] font-medium leading-snug">
                        <CheckIcon className="mt-[3px] h-3.5 w-3.5 shrink-0 text-orange" />
                        {g}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="relative mx-auto w-full max-w-[480px] lg:mr-0">
                <span
                  aria-hidden="true"
                  className="absolute -inset-px rounded-[2rem] bg-brand-gradient opacity-60 blur-[2px]"
                />
                <div className="relative rounded-[2rem] border border-white/10 bg-navy-600 p-8 md:p-10">
                  <span className="brand-tile grid h-14 w-14 place-items-center rounded-2xl text-white">
                    <ServiceIcon icon={service.icon} className="h-6 w-6" />
                  </span>
                  <p className="eyebrow mt-7 text-gold">What you walk away with</p>
                  <ul className="mt-5 space-y-4">
                    {service.glance.map((g) => (
                      <li key={g} className="flex items-start gap-3 text-lg leading-snug">
                        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-orange/15 text-orange">
                          <CheckIcon className="h-3 w-3" />
                        </span>
                        {g}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-8 border-t border-white/10 pt-5 font-display text-[15px] font-semibold text-white/60">
                    {category.label} <span className="text-white/30">&middot;</span> {category.tagline}
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* The problem */}
        <section className="section bg-cream" aria-labelledby="pains-title">
          <div className="container">
            <Reveal className="max-w-2xl">
              <p className="eyebrow text-orange-600">Sound familiar?</p>
              <h2 id="pains-title" className="headline mt-4">
                Here&apos;s where it hurts.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {service.pains.map((pain, i) => (
                <Reveal key={pain.title} delay={i * 90}>
                  <article className="card h-full">
                    <span className="font-display text-sm font-bold text-orange-600">0{i + 1}</span>
                    <h3 className="mt-3 text-xl">{pain.title}</h3>
                    <p className="mt-2 leading-relaxed text-navy-400">{pain.body}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* What's included */}
        <section id="included" className="section scroll-mt-16 bg-white" aria-labelledby="included-title">
          <div className="container">
            <Reveal className="max-w-2xl">
              <p className="eyebrow text-orange-600">{service.included.eyebrow}</p>
              <h2 id="included-title" className="headline mt-4">
                {service.included.title}
              </h2>
              <p className="lede mt-5">{service.included.lede}</p>
            </Reveal>
            <div
              className={`mt-12 grid gap-5 sm:grid-cols-2 ${service.included.items.length % 3 === 0 ? "lg:grid-cols-3" : ""}`}
            >
              {service.included.items.map((item, i) => (
                <Reveal key={item.title} delay={(i % 3) * 80}>
                  <div className="flex h-full gap-4 rounded-2xl border border-line bg-cream p-6 md:p-7">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-navy font-display text-sm font-bold text-orange">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-lg leading-snug">{item.title}</h3>
                      <p className="mt-1.5 leading-relaxed text-navy-400">{item.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            {service.included.footnote && (
              <Reveal>
                <p className="mt-8 max-w-3xl border-l-[3px] border-orange pl-5 leading-relaxed text-navy-400">
                  {service.included.footnote}
                </p>
              </Reveal>
            )}
          </div>
        </section>

        {/* Middle call to action */}
        <section className="relative overflow-hidden bg-navy py-16 text-white md:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.16] blur-3xl"
            style={{ background: "radial-gradient(circle,#F28D3D 0%,transparent 65%)" }}
          />
          <Reveal className="container relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-2xl font-display text-[1.75rem] font-bold leading-tight tracking-tighter md:text-[2.25rem]">
              &ldquo;{service.callout}&rdquo;
            </p>
            <PrimaryCta service={service} className="btn-primary shrink-0" />
          </Reveal>
        </section>

        {/* Formats */}
        {service.formats && (
          <section className="section bg-cream" aria-labelledby="formats-title">
            <div className="container">
              <Reveal className="max-w-2xl">
                <p className="eyebrow text-orange-600">{service.formats.eyebrow}</p>
                <h2 id="formats-title" className="headline mt-4">
                  {service.formats.title}
                </h2>
              </Reveal>
              <div className="mt-12 grid gap-5 md:grid-cols-3">
                {service.formats.items.map((f, i) => (
                  <Reveal key={f.title} delay={i * 90}>
                    <article className="card group relative h-full overflow-hidden hover:-translate-y-1 hover:shadow-elevated">
                      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-warm-gradient" />
                      <h3 className="text-2xl">{f.title}</h3>
                      <p className="mt-3 leading-relaxed text-navy-400">{f.body}</p>
                      {contactCta && (
                        <InterestLink
                          interest={service.interest}
                          className="mt-5 inline-flex min-h-[44px] items-center gap-2 font-display text-[15px] font-bold text-orange-600"
                        >
                          {service.hero.cta.label}
                          <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                            &rarr;
                          </span>
                        </InterestLink>
                      )}
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* How it works */}
        <section className="section bg-white" aria-labelledby="steps-title">
          <div className="container">
            <Reveal className="max-w-2xl">
              <p className="eyebrow text-orange-600">How it works</p>
              <h2 id="steps-title" className="headline mt-4">
                Simple, step by step.
              </h2>
            </Reveal>
            <ol className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 top-[27px] hidden h-[2px] bg-gradient-to-r from-orange via-gold to-sky lg:block"
              />
              {service.steps.map((step, i) => (
                <Reveal as="li" key={step.title} delay={i * 80} className="relative">
                  <span className="relative grid h-14 w-14 place-items-center rounded-full border-4 border-white bg-navy font-display text-lg font-bold text-orange shadow-soft">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 text-xl">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-navy-400">{step.body}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* Fit */}
        <section className="section bg-cream" aria-labelledby="fit-title">
          <div className="container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow text-orange-600">Is it for you?</p>
              <h2 id="fit-title" className="headline mt-4">
                Honest about fit.
              </h2>
              <p className="lede mt-5">
                If something else would serve you better, I&apos;ll tell you, even when it costs me the work.
              </p>
            </Reveal>
            <Reveal delay={100} className="flex flex-col gap-5">
              <div className="card">
                <p className="font-display text-lg font-bold">A good fit if</p>
                <ul className="mt-4 space-y-3">
                  {service.fit.good.map((g) => (
                    <li key={g} className="flex items-start gap-3 leading-snug text-navy-400">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-navy text-orange">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      {g}
                    </li>
                  ))}
                </ul>
              </div>
              {service.fit.notFit && (
                <div className="rounded-2xl border border-line p-7">
                  <p className="font-display text-lg font-bold">Probably not a fit if</p>
                  <ul className="mt-4 space-y-3">
                    {service.fit.notFit.map((g) => (
                      <li key={g} className="flex items-start gap-3 leading-snug text-navy-400">
                        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-navy/[0.08] text-navy-400">
                          <XIcon className="h-3 w-3" />
                        </span>
                        {g}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Reveal>
          </div>
        </section>

        {/* Proof */}
        {service.proof && (
          <section className="section relative overflow-hidden bg-navy text-white" aria-labelledby="proof-title">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-40 top-1/4 h-[520px] w-[620px] rounded-full opacity-[0.16] blur-3xl"
              style={{ background: "radial-gradient(circle,#2B69D8 0%,transparent 65%)" }}
            />
            <div className="container relative">
              <Reveal className="max-w-2xl">
                <p className="eyebrow text-gold">{service.proof.eyebrow}</p>
                <h2 id="proof-title" className="headline mt-4">
                  {service.proof.title}
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-white/70">{service.proof.body}</p>
              </Reveal>

              {service.proof.list && (
                <div className="mt-12 grid gap-4 sm:grid-cols-2">
                  {service.proof.list.map((item, i) => (
                    <Reveal key={item.title} delay={(i % 2) * 80}>
                      <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-7">
                        <h3 className="text-lg">{item.title}</h3>
                        <p className="mt-1.5 leading-relaxed text-white/65">{item.body}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              )}

              {quotes.length > 0 && (
                <div className={`mt-12 grid gap-5 ${quotes.length === 3 ? "md:grid-cols-3" : quotes.length === 2 ? "md:grid-cols-2" : "max-w-3xl"}`}>
                  {quotes.map((q, i) => (
                    <Reveal key={q.slug} delay={i * 90}>
                      <figure className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.05] p-6 md:p-7">
                        <blockquote className="flex-1 font-display text-xl font-bold leading-snug tracking-tighter">
                          &ldquo;{q.text}&rdquo;
                        </blockquote>
                        <figcaption className="mt-6 flex items-center gap-3">
                          <Image
                            src={cardSrc(q.slug)}
                            alt=""
                            width={48}
                            height={60}
                            className="h-12 w-12 rounded-full object-cover"
                          />
                          <span className="text-[15px] leading-snug">
                            <span className="block font-display font-bold">{q.name}</span>
                            <span className="text-white/55">{q.role}</span>
                          </span>
                        </figcaption>
                      </figure>
                    </Reveal>
                  ))}
                </div>
              )}
              {quotes.length > 0 && (
                <Reveal>
                  <a
                    href="/testimonials"
                    className="group mt-8 inline-flex min-h-[44px] items-center gap-2 font-display text-[15px] font-bold text-orange"
                  >
                    Watch their stories
                    <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </a>
                </Reveal>
              )}
            </div>
          </section>
        )}

        {/* FAQ */}
        <section id="faq" className="section bg-white" aria-labelledby="faq-title">
          <div className="container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow text-orange-600">FAQ</p>
              <h2 id="faq-title" className="headline mt-4">
                Fair questions.
              </h2>
              <p className="lede mt-5">
                Anything else? Email me at{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4"
                >
                  {site.email}
                </a>
                .
              </p>
            </Reveal>
            <FaqList items={service.faqs} />
          </div>
        </section>

        {/* Related */}
        <section className="section bg-cream" aria-labelledby="related-title">
          <div className="container">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <Reveal className="max-w-2xl">
                <p className="eyebrow text-orange-600">Works well with</p>
                <h2 id="related-title" className="headline mt-4">
                  Related services.
                </h2>
              </Reveal>
              <Reveal delay={80}>
                <a href={SERVICES_PATH} className="btn-ghost-light">
                  See all services
                </a>
              </Reveal>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {related.map((r, i) => (
                <Reveal key={r.slug} delay={i * 90}>
                  <ServiceCard service={r} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <Contact
          interest={service.interest}
          {...(contactCta
            ? {
                title: `${service.hero.cta.label}.`,
                lede: "Tell me a little about you and what you're looking for. I read every message myself and reply within one business day.",
              }
            : {})}
        />
      </main>

      <SiteFooter current={service.href} />
      <MobileCta
        {...(contactCta ? { primary: { href: "#contact", label: service.hero.cta.label } } : {})}
        secondary={{ href: "#included", label: "What's included" }}
        hideWhileVisible={[]}
      />
      <CalendlyDialog />
    </>
  );
}
