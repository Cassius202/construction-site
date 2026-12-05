import { siteConfig } from "../config/site_config";
import Link from "next/link";

const eyebrow =
  "mb-4 text-[11px] font-bold tracking-[0.16em] uppercase text-[#ff6a28]";

export function HomeSections() {
  const { shortName, services } = siteConfig;

  return (
    <>
      <section
        className="mx-auto max-w-[780px] px-6 pt-10 pb-15 text-center md:pt-14 md:pb-[75px]"
        id="about"
      >
        <p className={eyebrow}>Why {shortName}</p>
        <h2 className="mb-4 text-[clamp(36px,5vw,65px)] leading-none">
          Solid thinking. Strong foundations.
        </h2>
        <p className="text-neutral-500 dark:text-neutral-400">
          We bring local knowledge, careful project management, and quality
          craft to every build.
        </p>
      </section>
      <section
        className="mx-auto grid max-w-[1180px] gap-4 px-6 pb-[70px] md:grid-cols-3 md:pb-[110px]"
        id="services"
      >
        {services.map((service) => (
          <article
            className="relative isolate flex min-h-[220px] flex-col justify-end overflow-hidden rounded-[20px] bg-[#f1eee9] p-7 text-neutral-900"
            key={service.title}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-cover bg-center opacity-45 saturate-50"
              style={{ backgroundImage: `url("${service.image}")` }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-linear-to-t from-[#f1eee9] via-[#f1eee9]/90 to-transparent"
            />
            <h2 className="mb-3 text-[27px] leading-none">{service.title}</h2>
            <p className="text-sm leading-relaxed text-[#56615f]">
              {service.description}
            </p>
          </article>
        ))}
        <div className="mt-3 flex justify-center md:col-span-3">
          <Link href="#contact" className="inline-flex items-center rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-[#c43c00]">
            Discuss your project
          </Link>
        </div>
      </section>
    </>
  );
}
