import { siteConfig } from "../config/site_config";
import { FaqQuestion } from "./faq-question";
import Link from "next/link";

export function HomeFaq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mx-auto grid w-full max-w-[1180px] gap-8 px-6 py-16 md:grid-cols-[1fr_2fr] md:gap-12 md:py-24"
    >
      <div className="text-center md:text-left">
        <h2 id="faq-heading" className="mx-auto max-w-[15ch] text-[clamp(36px,5vw,65px)] leading-none md:mx-0">
          Frequently asked questions
        </h2>
        <Link
          href="#contact"
          className="mt-6 inline-flex rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-[#c43c00]"
        >
          Contact us
        </Link>
      </div>

      <div className="divide-y divide-neutral-300 border-y border-neutral-300 dark:divide-neutral-700 dark:border-neutral-700">
        {siteConfig.faqs.map(({ question, answer }) => (
          <FaqQuestion key={question} question={question}>
            <p className="pb-5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
              {answer}
            </p>
          </FaqQuestion>
        ))}
      </div>
    </section>
  );
}
