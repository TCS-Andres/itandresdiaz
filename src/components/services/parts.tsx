import {
  BookOpenIcon,
  BotIcon,
  CameraIcon,
  GlobeIcon,
  HandshakeIcon,
  HeartIcon,
  MegaphoneIcon,
  MonitorIcon,
  PaletteIcon,
  TargetIcon,
  UsersIcon,
  ZapIcon,
} from "@/components/icons";
import type { JSX } from "react";
import type { IconKey, ServiceLink } from "@/lib/services";

const ICONS: Record<IconKey, (p: { className?: string }) => JSX.Element> = {
  target: TargetIcon,
  handshake: HandshakeIcon,
  bot: BotIcon,
  book: BookOpenIcon,
  zap: ZapIcon,
  globe: GlobeIcon,
  camera: CameraIcon,
  megaphone: MegaphoneIcon,
  palette: PaletteIcon,
  users: UsersIcon,
  monitor: MonitorIcon,
  heart: HeartIcon,
};

export function ServiceIcon({ icon, className = "h-5 w-5" }: { icon: IconKey; className?: string }) {
  const Icon = ICONS[icon];
  return <Icon className={className} />;
}

/** A whole-card link to one service: icon, name, one line and an arrow. */
export function ServiceCard({ service, tone = "light" }: { service: ServiceLink; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <a
      href={service.href}
      className={`group flex h-full flex-col rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 md:p-7 ${
        dark
          ? "border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.07]"
          : "border-line bg-white shadow-soft hover:shadow-elevated"
      }`}
    >
      <span className="brand-tile grid h-11 w-11 place-items-center rounded-xl text-white">
        <ServiceIcon icon={service.icon} className="h-5 w-5" />
      </span>
      <h3 className={`mt-5 text-balance text-xl ${dark ? "text-white" : ""}`}>{service.name}</h3>
      <p className={`mt-2 flex-1 leading-relaxed ${dark ? "text-white/65" : "text-navy-400"}`}>{service.short}</p>
      <span
        className={`mt-5 inline-flex items-center gap-2 font-display text-[15px] font-bold ${
          dark ? "text-orange" : "text-orange-600"
        }`}
      >
        {service.href.startsWith("/services") ? "See the details" : "Visit the community"}
        <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
          &rarr;
        </span>
      </span>
    </a>
  );
}
