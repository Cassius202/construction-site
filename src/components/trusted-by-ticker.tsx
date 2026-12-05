import Image from "next/image";
import { assets } from "../constants/assets";
import "./trusted-by-ticker.css";

export function TrustedByTicker() {
  return (
    <section aria-label="Trusted by partners" className="mx-2 mt-2 h-[104px] rounded-3xl bg-neutral-950 px-4 py-2 text-white sm:h-auto sm:px-8 sm:pt-8 sm:pb-4">
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-0 text-center sm:mb-3">
          <h2 id="trusted-by-heading" className="hidden font-sans text-sm font-semibold tracking-widest uppercase sm:block">Trusted by</h2>
        </div>
        <div className="trusted-logo-viewport overflow-hidden">
          <div className="trusted-logo-track flex w-max flex-nowrap">
            {[false, true].map((duplicate) => (
              <ul
                key={String(duplicate)}
                aria-hidden={duplicate || undefined}
                className="trusted-logo-group flex shrink-0 flex-nowrap"
              >
                {assets.trustedByLogos.map((src) => (
                  <li key={src} className="grid h-20 w-32 shrink-0 place-items-center sm:w-36">
                    <Image
                      src={src}
                      alt=""
                      width={128}
                      height={48}
                      unoptimized
                      className="h-12 w-full object-contain opacity-60 brightness-90 grayscale transition-[filter,opacity] hover:opacity-100 hover:brightness-110 hover:grayscale-0"
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-4 text-center">

      </div>
    </section>
  );
}
