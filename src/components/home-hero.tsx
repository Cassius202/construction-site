import { siteConfig } from "../config/site_config";
import { assets } from "../constants/assets";
import Link from "next/link";

const eyebrow =
  "mb-4 text-[11px] font-bold tracking-[0.16em] uppercase text-[#ff6a28]";
const button =
  "inline-flex items-center justify-center rounded-[10px] px-[18px] py-[13px] text-[11px] font-bold uppercase text-white hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-safe:transition-[scale,translate,filter] motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:-translate-y-0.5 motion-safe:hover:scale-[1.04] motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98]";

export function HomeHero() {
  const { hero } = siteConfig;
  const { desktop, mobile } = assets.heroImage;

  return (
    <section className="relative flex h-[calc(100dvh-112px)] min-h-0 max-h-none items-center overflow-hidden rounded-b-3xl px-5 pt-21 pb-12 text-white sm:h-dvh sm:min-h-svh sm:max-h-dvh sm:px-6 md:h-auto md:max-h-none md:items-end md:px-[clamp(24px,7vw,92px)] md:pt-24 md:pb-18">
      <picture className="absolute inset-0">
        <source media="(width < 48rem)" srcSet={mobile.src} />
        <img
          className="size-full object-cover"
          src={desktop.src.src}
          alt="Construction professional holding a hard hat"
        />
      </picture>
      <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#101415]/85 via-[#101415]/40 to-[#101415]/20" />
      <div className="relative flex min-w-0 max-w-[590px] flex-col gap-y-3 max-md:max-h-full max-md:overflow-y-auto md:gap-y-0">
        <p className={`${eyebrow} max-md:mb-0`}>{hero.eyebrow}</p>
        <h1 className="text-[clamp(42px,11vw,58px)] leading-none tracking-[-0.02em] md:mb-6 md:text-[clamp(50px,7vw,98px)] md:whitespace-nowrap">
          We build Nigeria&apos;s <br />next chapter.
        </h1>
        <p className="max-w-[370px] text-[15px] leading-6 text-white/80 lg:max-w-[450px]">
          {hero.description}
        </p>
        <div className="mt-2 grid grid-cols-2 gap-2 md:mt-8 md:flex">
          <Link className={`${button} w-full bg-primary`} href="#contact">
            {hero.primaryCta.label}
          </Link>
          <Link
            className={`${button} w-full border border-white/25 bg-neutral-900/60`}
            href="#services"
          >
            Explore services
          </Link>
        </div>
      </div>
    </section>
  );
}
