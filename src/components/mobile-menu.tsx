"use client";

import { useIconHover } from "@animateicons/react";
import { TextAlignJustifyStart, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navlinks } from "../constants/assets";

function MobileMenuLink({
  icon: Icon,
  label,
  href,
  active,
  onNavigate,
}: (typeof navlinks)[number] & { active: boolean; onNavigate: () => void }) {
  const { ref, triggerProps } = useIconHover();

  return (
    <li>
      <Link
        {...triggerProps}
        href={href}
        aria-current={active ? "page" : undefined}
        className="flex min-h-14 items-center gap-4 rounded-lg px-3 text-lg font-semibold text-neutral-200 hover:bg-white/5 aria-[current=page]:bg-primary/10 aria-[current=page]:text-orange-400"
        onNavigate={onNavigate}
      >
        <span className="pointer-events-none shrink-0" aria-hidden="true">
          <Icon ref={ref} size={23} color="currentColor" duration={0.35} />
        </span>
        {label}
      </Link>
    </li>
  );
}

export function MobileMenu({ quoteHref, contactEmail }: {
  quoteHref: string;
  contactEmail: string;
}) {
  const drawer = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const desktop = window.matchMedia("(min-width: 64rem)");
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) drawer.current?.close();
    }
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-controls="mobile-menu"
        className="grid size-11 place-items-center rounded-xl border border-white/20 text-white hover:bg-white/10 lg:hidden"
        onClick={() => drawer.current?.showModal()}
      >
        <TextAlignJustifyStart className="size-6 -scale-x-100" aria-hidden="true" />
      </button>

      <dialog
        ref={drawer}
        id="mobile-menu"
        aria-labelledby="mobile-menu-heading"
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[90vw] max-w-sm overflow-y-auto overscroll-contain border-l border-white/10 bg-neutral-950 px-5 py-6 text-white shadow-2xl backdrop:bg-black/65 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:starting:translate-x-full"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            const bounds = event.currentTarget.getBoundingClientRect();
            if (event.clientX < bounds.left) drawer.current?.close();
          }
        }}
      >
        {mounted && <>
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-4">
          <h2 id="mobile-menu-heading" className="font-sans text-xl font-extrabold">Menu</h2>
          <button
            type="button"
            aria-label="Close menu"
            className="grid size-11 place-items-center rounded-xl border border-white/15 hover:bg-white/10"
            onClick={() => drawer.current?.close()}
          >
            <X className="size-5" aria-hidden="true" />
          </button>
          </div>
          <nav aria-label="Mobile navigation">
          <ul className="space-y-1">
            {navlinks.map((item) => (
              <MobileMenuLink
                key={item.href}
                {...item}
                active={pathname === item.href}
                onNavigate={() => drawer.current?.close()}
              />
            ))}
          </ul>
          </nav>
          <div className="mt-6 grid gap-3 border-t border-white/10 pt-6 sm:grid-cols-2">
          <Link
            href={quoteHref}
            className="rounded-xl bg-primary px-4 py-3 text-center font-semibold text-white hover:bg-[#c43c00]"
            onNavigate={() => drawer.current?.close()}
          >
            Get a quote
          </Link>
          <a
            href={`mailto:${contactEmail}`}
            className="rounded-xl border border-white/20 px-4 py-3 text-center font-semibold hover:bg-white/10"
            onClick={() => drawer.current?.close()}
          >
            Contact
          </a>
          </div>
        </>}
      </dialog>
    </>
  );
}
