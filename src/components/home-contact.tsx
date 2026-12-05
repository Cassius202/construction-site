import { siteConfig } from "../config/site_config";

const button =
  "inline-flex items-center justify-center rounded-[10px] px-[18px] py-[13px] text-[11px] font-bold uppercase text-white";

export function HomeContact() {
  const { contact } = siteConfig;

  return (
    <section
      className="mx-4 mb-4 flex flex-col items-center justify-between gap-6 rounded-[22px] bg-[#202827] px-[clamp(25px,6vw,80px)] py-[55px] text-white md:mx-6 md:mb-6 md:flex-row md:items-center"
      id="contact"
    >
      <div className="text-center md:text-left">
        <p className="mb-4 text-[11px] font-bold tracking-[0.16em] text-[#ff6a28] uppercase">Let&apos;s build</p>
        <h2 className="mx-auto text-[clamp(36px,5vw,65px)] leading-none md:mx-0">
          Have a project in mind?
        </h2>
      </div>
      <a
        className={`${button} shrink-0 bg-primary`}
        href={`mailto:${contact.email}`}
      >
        Talk to our team
      </a>
    </section>
  );
}
