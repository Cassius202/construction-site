import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "../config/site_config";

export function HomeProjects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="mx-auto w-full max-w-[1180px] px-6 pb-16 md:pb-24">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-5 md:items-end">
        <div className="mx-auto text-center md:mx-0 md:text-left">
          <p className="mb-3 text-xs font-bold tracking-widest text-[#c43c00] uppercase dark:text-orange-400">Our works</p>
          <h2 id="projects-heading" className="mx-auto w-fit max-w-full text-[clamp(36px,5vw,65px)] leading-none md:mx-0">Selected projects</h2>
          <p className="mx-auto mt-3 text-sm text-neutral-600 dark:text-neutral-400">Sample projects across Nigeria</p>
        </div>
        <Link
          href={siteConfig.hero.secondaryCta.href}
          className="hidden items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white hover:bg-[#c43c00] sm:inline-flex"
        >
          View All Projects <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {siteConfig.projects.map(({ title, location, href, image }, index) => (
          <li key={href} className={`group rounded-[28px] border border-white/15 bg-neutral-900 text-white shadow-sm ${index >= 3 ? "max-sm:hidden" : ""}`}>
            <Link href={href} className="flex h-full flex-col rounded-[inherit] p-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-neutral-800">
                <Image
                  src={`${image}?auto=format&fit=crop&w=800&h=500&q=75`}
                  alt=""
                  fill
                  unoptimized
                  className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col items-start px-4 pt-4 pb-3 md:px-5">
                <p className="mb-2 text-xs font-semibold text-orange-400">{location}</p>
                <h3 className="mb-4 text-xl leading-tight font-bold">{title}</h3>
                <span className="mt-auto inline-flex min-h-10 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-semibold ring-1 ring-white/15 group-hover:bg-white/20">
                  Read more <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex justify-center sm:hidden">
        <Link
          href={siteConfig.hero.secondaryCta.href}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white hover:bg-[#c43c00]"
        >
          View All Projects <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
