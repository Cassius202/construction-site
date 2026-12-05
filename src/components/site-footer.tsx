import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "../config/site_config";
import { assets } from "../constants/assets";
import ScrambleOnHover from "./effects/scrambleOnHover";
import { TrademarkYear } from "./trademark-year";

export function SiteFooter() {
  const { contact, footer, hero, name, shortName, social } = siteConfig;

  return (
    <footer className="mx-2 mb-2 overflow-hidden rounded-[22px] bg-neutral-950 text-white">
      <div className="px-[clamp(18px,6vw,88px)] pt-[clamp(24px,5vw,72px)]">
        <Link className="mb-[clamp(24px,3vw,42px)] inline-block" href="/" aria-label={`${name} home`}>
          <Image
            className="h-auto w-[clamp(36px,5vw,56px)] brightness-0 invert"
            src={assets.logos.default}
            alt=""
            width={56}
            height={55}
            unoptimized
          />
        </Link>

        <div className="grid grid-cols-2 gap-[clamp(20px,4vw,64px)] md:grid-cols-[minmax(0,1fr)_minmax(0,.8fr)_minmax(0,1.65fr)]">
          {footer.linkGroups.map((group) => (
            <nav className="grid content-start justify-items-start gap-2" aria-label={group.label} key={group.label}>
              <p className="mb-1 text-[13px] text-neutral-400">{group.label}</p>
              {group.links.map((link) => (
                <Link className="text-[clamp(14px,1.45vw,21px)] leading-tight font-semibold hover:underline" href={link.href} key={link.href}>
                  {link.label}
                </Link>
              ))}
            </nav>
          ))}
          <div className="col-span-full md:col-span-1">
            <p className="mb-1 text-[13px] text-neutral-400">Get in touch</p>
            <a className="inline-block text-[clamp(18px,2.65vw,42px)] leading-tight font-semibold tracking-tight wrap-anywhere hover:underline" href={`mailto:${contact.email}`} aria-label={contact.email}>
              <span aria-hidden="true">
                <ScrambleOnHover text={contact.email} duration={0.35} />
              </span>
            </a>
            <p className="mt-3 text-[13px] text-neutral-400">{contact.address}</p>
          </div>
        </div>

        <div className="mt-[clamp(24px,4vw,60px)] flex flex-wrap items-center justify-between gap-4">
          <nav className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-neutral-400" aria-label="Legal and support">
            {footer.legalLinks.map((link) => (
              <Link className="hover:underline" href={link.href} key={link.href}>{link.label}</Link>
            ))}
          </nav>
          <Link className="rounded-lg border border-neutral-600 px-3.5 py-2.5 text-[13px] hover:underline" href={hero.secondaryCta.href}>
            {hero.secondaryCta.label} <span className="ms-1.5" aria-hidden="true">↗</span>
          </Link>
        </div>

        <Link className="@container mt-[clamp(28px,5vw,68px)] mb-6 flex justify-center" href="/" aria-label={`${name} home`}>
          <span className="font-sans text-[30cqi] leading-none font-extrabold tracking-[-0.045em]">{shortName}</span>
        </Link>
      </div>

      <div className="relative isolate flex flex-col justify-between gap-4 bg-[url('/images/fullbleed.webp')] bg-cover bg-position-[center_44%] px-[clamp(18px,6vw,88px)] py-5 before:absolute before:inset-0 before:-z-10 before:bg-black/80 md:flex-row md:items-center">
        <nav className="flex flex-wrap gap-x-4 gap-y-2 text-xs capitalize" aria-label="Social media">
          {Object.entries(social).map(([platform, href]) => (
            <a className="hover:underline" href={href} key={platform}>{platform}</a>
          ))}
        </nav>
        <p className="text-[clamp(16px,2vw,26px)] font-semibold">{footer.tagline}</p>
        <small className="text-xs">© <TrademarkYear /> {name}</small>
      </div>
    </footer>
  );
}
