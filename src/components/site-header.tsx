"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "../config/site_config";
import { assets, navlinks } from "../constants/assets";
import { MobileMenu } from "./mobile-menu";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-2.5 top-2.5 z-50 mx-auto flex max-w-[1180px] items-center justify-between gap-3 rounded-2xl border border-white/25 bg-neutral-950/80 px-3 py-2.5 text-white shadow-lg backdrop-blur-md md:inset-x-4 md:top-4 md:gap-5 md:px-4">
      <Link
        className="flex items-center gap-2.5 text-2xl leading-none font-extrabold tracking-tight md:text-[28px]"
        href="/"
        aria-label={`${siteConfig.name} home`}
      >
        <Image className="size-8 shrink-0 md:size-9" src={assets.logos.orange} alt="" width={36} height={36} unoptimized />
        <span>{siteConfig.shortName}</span>
      </Link>
      <nav className="hidden flex-1 justify-center gap-3 text-sm font-semibold text-white/85 lg:flex xl:gap-8" aria-label="Primary navigation">
        {navlinks.map((item) => (
          <Link
            className={`relative rounded-full py-1 transition-colors hover:text-white ${pathname === item.href ? "bg-primary px-3 text-white" : "text-white/85"}`}
            key={item.href}
            href={item.href}
            aria-current={pathname === item.href ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <MobileMenu
        quoteHref={siteConfig.hero.primaryCta.href}
        contactEmail={siteConfig.contact.email}
      />
      <div className="hidden shrink-0 gap-1.5 text-sm font-semibold lg:flex">
        <Link className="rounded-xl bg-primary px-4 py-2.5" href={siteConfig.hero.primaryCta.href}>
          Get a quote
        </Link>
        <Link
          className="inline-flex rounded-xl bg-white px-4 py-2.5 text-neutral-900"
          href={`mailto:${siteConfig.contact.email}`}
        >
          Contact
        </Link>
      </div>
    </header>
  );
}
