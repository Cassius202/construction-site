"use client";

import { Play } from "lucide-react";
import { useRef, useState } from "react";

export function TestimonialPlayer({ src, poster }: { src: string; poster: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showControls, setShowControls] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-[22px] bg-black ring-1 ring-white/15">
      <video
        ref={videoRef}
        aria-labelledby="testimonial-heading"
        className="block aspect-video w-full object-contain"
        src={src}
        poster={poster}
        controls={showControls}
        playsInline
        preload="none"
      />
      {!showControls && (
        <button
          type="button"
          aria-label="Play client testimonial"
          className="group absolute inset-0 grid cursor-pointer place-items-center bg-black/20 hover:bg-black/30 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
          onClick={() => {
            setShowControls(true);
            videoRef.current?.focus();
            void videoRef.current?.play().catch(() => {
              // Keep the native controls available if playback fails to start.
            });
          }}
        >
          <span className="grid size-16 place-items-center rounded-full bg-primary text-neutral-950 shadow-lg group-hover:bg-orange-400 sm:size-20">
            <Play className="ml-1 size-7 fill-current sm:size-8" aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  );
}
