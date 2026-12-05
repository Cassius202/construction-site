import { testimonialPoster } from "../constants/assets";
import { TestimonialPlayer } from "./testimonial-player";

export function HomeTestimonial() {
  const videoUrl = process.env.TESTIMONIAL_VIDEO_URL?.trim();

  if (!videoUrl) return null;

  return (
    <section
      aria-labelledby="testimonial-heading"
      className="mx-auto w-full max-w-[1180px] px-6 pt-16 md:pt-24"
    >
      <div className="grid items-center gap-8 md:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] md:gap-12">
        <div className="mx-auto max-w-md text-center md:mx-0 md:text-left">
          <p className="mb-4 text-xs font-bold tracking-[0.18em] text-orange-400 uppercase">Client testimonial</p>
          <h2 id="testimonial-heading" className="mx-auto text-[clamp(36px,5vw,68px)] leading-[.95] tracking-tight md:mx-0">
            See what it feels like to build with Caesar.
          </h2>
          <p className="mx-auto mt-5 max-w-sm text-sm leading-relaxed text-foreground/75 md:mx-0 md:text-base">
            Hear directly from a client about the process, the people, and the care behind their project.
          </p>
        </div>
        <TestimonialPlayer src={videoUrl} poster={testimonialPoster} />
      </div>
    </section>
  );
}
