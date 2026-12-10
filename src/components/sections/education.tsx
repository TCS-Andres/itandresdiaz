import { Reveal } from "@/components/reveal";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";
import { CourseDeck, Stars } from "@/components/education/parts";
import { PATH, SKOOL_URL, teaser } from "@/lib/education";

/** Home page section that leads to /education and the Skool community. */
export function Education() {
  const [left, right, front] = teaser.covers;
  return (
    <section id="education" className="section overflow-hidden bg-white" aria-labelledby="education-title">
      <div className="container grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow text-orange-600">{teaser.eyebrow}</p>
          <h2 id="education-title" className="headline mt-4">
            {teaser.title}
          </h2>
          <p className="lede mt-5 max-w-xl">{teaser.lede}</p>

          <ul className="mt-7 flex flex-col gap-3">
            {teaser.points.map((point) => (
              <li key={point} className="flex items-center gap-3 font-display text-[17px] font-semibold">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-orange/15 text-orange-600">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                {point}
              </li>
            ))}
          </ul>

          <p className="mt-7 flex items-center gap-3 text-[15px] font-medium text-navy-400">
            <Stars />
            {teaser.rating}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={PATH} className="btn-primary group">
              {teaser.primary}
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <a href={SKOOL_URL} className="btn-ghost-light">
              {teaser.secondary}
            </a>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <a href={PATH} aria-label={`${teaser.primary}: the courses inside the community`} className="block">
            <CourseDeck
              back={[
                { src: left, alt: "" },
                { src: right, alt: "" },
              ]}
              front={{ src: front, alt: "" }}
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
