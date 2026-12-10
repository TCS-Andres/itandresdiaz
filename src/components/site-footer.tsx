import { InstagramIcon, LinkedInIcon } from "@/components/icons";
import { follow, nav, navHref, site } from "@/lib/site";

const SOCIAL_ICONS = { linkedin: LinkedInIcon, instagram: InstagramIcon };

export function SiteFooter({ current }: { current?: string } = {}) {
  return (
    <footer className="border-t border-white/10 bg-navy-600 py-12 text-white">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-white-text.svg"
              alt={site.company}
              width={180}
              height={72}
              className="h-10 w-auto"
            />
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/55">
              {site.footerTagline}
            </p>
            <div className="mt-5 flex gap-3">
              {follow.accounts.map((account) => {
                const Icon = SOCIAL_ICONS[account.key];
                return (
                  <a
                    key={account.key}
                    href={account.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${account.cta} (opens in a new tab)`}
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-orange hover:text-orange"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                );
              })}
            </div>
          </div>

          <nav className="flex flex-wrap gap-x-7 gap-y-1 lg:gap-y-3" aria-label="Footer">
            {nav.map((item) => (
              <a
                key={item.href}
                href={navHref(item, current)}
                className="inline-flex min-h-[44px] items-center font-display text-[15px] font-semibold text-white/60 transition-colors hover:text-orange"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-7 text-sm text-white/45 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {site.company}. Built with excellence.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-orange"
            >
              {site.email}
            </a>
            <span>{site.location}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
