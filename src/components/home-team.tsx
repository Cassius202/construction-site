import { siteConfig } from "../config/site_config";
import { RevealCard } from "./effects/reveal-card";
import Link from "next/link";

const portraitPositions = [
  "bg-right-top",
  "bg-left-top",
  "bg-left-bottom",
  "bg-right-bottom",
];

export function HomeTeam() {
  return (
    <section id="team" aria-labelledby="team-heading" className="mx-2 rounded-[22px] bg-[#f4f0e5] px-4 py-12 text-neutral-950 sm:px-8 md:py-20">
      <div className="mx-auto max-w-[1132px]">
        <div className="text-center md:text-left">
        <p className="mb-3 text-xs font-bold tracking-widest text-[#a6370c] uppercase">Our team</p>
        <h2 id="team-heading" className="mx-auto max-w-[15ch] text-[clamp(36px,5vw,65px)] leading-none md:mx-0">
          The people behind every build
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-neutral-700 md:mx-0 md:text-base">
          From planning and cost estimates to daily site checks, here’s who handles each part of a Caesar build.
        </p>
        </div>

        <ul className="mt-7 grid grid-cols-2 gap-3 pb-3 lg:grid-cols-4">
          {siteConfig.team.map(({ name, role, responsibility }, index) => (
            <RevealCard key={name} index={index} className="overflow-hidden rounded-2xl bg-white">
              <div className={`relative isolate flex aspect-square items-end overflow-hidden bg-[#dca734] p-3 ${portraitPositions[index]} bg-size-[200%_200%] bg-[url('/images/caesar-team-portraits.png')]`}>
                <div className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-linear-to-t from-black/85 to-transparent" />
                <div className="text-white">
                  <h3 className="text-base leading-tight font-bold md:text-lg">{name}</h3>
                  <p className="mt-0.5 text-sm text-white/90">{role}</p>
                </div>
              </div>
              <p className="px-3 py-3 text-sm text-neutral-700">{responsibility}</p>
            </RevealCard>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap justify-center gap-3 md:justify-start">
          <Link href="#contact" className="inline-flex items-center rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-[#c43c00]">
            Talk to us
          </Link>
          <Link href="#projects" className="inline-flex items-center rounded-xl border border-neutral-950/25 px-5 py-3 text-sm font-semibold hover:bg-black/5">
            See our work
          </Link>
        </div>
      </div>
    </section>
  );
}
