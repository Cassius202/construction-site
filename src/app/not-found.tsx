import Image from "next/image";
import Link from "next/link";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";

const whatsappUrl =
  "https://wa.me/2349161152071?text=Hello%2C%20I%27d%20like%20to%20discuss%20a%20project%20with%20you";
const profileImageUrl =
  "https://wxdieotsovdxhygqqbdp.supabase.co/storage/v1/object/public/profile_pictures/profile-image.jpg";

export default function NotFound() {
  return (
    <main id="preview-not-found" className="grid min-h-dvh flex-1 place-items-center bg-neutral-950 px-5 py-24 text-white">
      <Link
        href="/"
        className="fixed top-4 right-4 z-50 inline-flex min-h-10 items-center rounded-full border border-white/20 bg-neutral-900 px-4 text-sm font-semibold hover:bg-neutral-800 md:hidden"
      >
        Back home
      </Link>

      <section aria-labelledby="preview-heading" className="w-full max-w-2xl rounded-3xl border border-white/10 bg-neutral-900 p-6 sm:p-10">
        <Image
          src={profileImageUrl}
          alt=""
          width={88}
          height={88}
          unoptimized
          className="mb-6 size-20 rounded-full bg-neutral-800 object-cover ring-2 ring-primary/60"
        />
        <p className="mb-3 text-xs font-bold tracking-widest text-orange-400 uppercase">Website preview</p>
        <h1 id="preview-heading" className="text-[clamp(2.5rem,7vw,4.5rem)] leading-none">Liked what you saw?</h1>
        <p className="mt-4 max-w-md leading-relaxed text-neutral-300">
          This page isn’t part of the preview. If you’d like a website like this for your business, get in touch. Let’s talk about your project.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a href={whatsappUrl} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white hover:bg-[#c43c00]">
            Contact me on WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <Link href="/" className="hidden min-h-11 items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold hover:bg-white/10 md:inline-flex">
            <ArrowDownLeft size={16} aria-hidden="true" /> Back to the preview
          </Link>
        </div>
        <a className="mt-4 inline-block text-sm text-neutral-300 underline-offset-4 hover:underline" href="tel:+2349161152071">
          +234 916 115 2071
        </a>
      </section>
    </main>
  );
}
