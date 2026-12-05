# Prompt: Replicate These React / Next.js Effects

Copy the prompt below into Codex or another coding agent when recreating this effects system in a different React or Next.js project.

```text
You are working in a React or Next.js project. Recreate the following small, reusable animation system under:

src/components/effects/

The effects should be production-ready, typed with TypeScript, accessible, and easy to reuse. If this is a Next.js App Router project, add "use client" to every component that uses hooks, browser APIs, or animation libraries. Do not use random values during server render. Keep animations isolated to the component that needs them.

Install or use the project's existing animation library. Prefer `motion/react` for new components. If the project already uses `framer-motion`, keep that import style consistent instead of installing a second animation package.

Create these effects:

1. RevealCard

Create a reusable list/card reveal component that:

- Renders a `motion.li`.
- Accepts `children`, `className`, and `index` props.
- Starts slightly below its final position, around 12px down.
- Animates to its natural position when it enters the viewport.
- Animates only once using `viewport={{ once: true, amount: 0.2 }}`.
- Staggers each card using `index * 0.06` seconds.
- Uses `useReducedMotion()` and disables movement and delay when reduced motion is requested.
- Does not change layout dimensions while animating.

Use this implementation pattern:
```
"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type RevealCardProps = {
  children: ReactNode;
  className?: string;
  index?: number;
};

export function RevealCard({
  children,
  className = "",
  index = 0,
}: RevealCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.li
      className={className}
      initial={{ y: reduceMotion ? 0 : 12 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: reduceMotion ? 0 : 0.32,
        delay: reduceMotion ? 0 : index * 0.06,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.li>
  );
}
```

2. ScrambleText

Create an automatic text descramble effect that:

- Accepts `text`, `duration`, `className` or `classString`, and `delay` props.
- Initially displays the real text so the server and client HTML match.
- On mount, replaces characters with random symbols and progressively reveals the real text from left to right.
- Preserves spaces while scrambling.
- Uses a timer and interval at approximately 60 frames per second.
- Clears both timers on unmount.
- Ends with the exact original string.
- Uses a client component because it needs state and timers.
- Never uses `Math.random()` to create the initial server-rendered value.

Use this implementation pattern:
```
"use client";

import { useEffect, useState } from "react";

const SCRAMBLE_CHARS = "!@#$%^&*()_+-=[]{}|;:,.<>?/0123456789";

type ScrambleTextProps = {
  text: string;
  duration?: number;
  delay?: number;
  className?: string;
};

export default function ScrambleText({
  text,
  duration = 1,
  delay = 0,
  className = "",
}: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    let intervalId: ReturnType<typeof setInterval> | undefined;

    const timeoutId = setTimeout(() => {
      let frame = 0;
      const totalFrames = Math.max(1, Math.round(duration * 60));

      intervalId = setInterval(() => {
        frame += 1;
        const revealCount = Math.floor((frame / totalFrames) * text.length);

        setDisplay(
          text
            .split("")
            .map((character, index) => {
              if (character === " ") return " ";
              if (index < revealCount) return character;
              return SCRAMBLE_CHARS[
                Math.floor(Math.random() * SCRAMBLE_CHARS.length)
              ];
            })
            .join(""),
        );

        if (frame >= totalFrames) {
          setDisplay(text);
          if (intervalId) clearInterval(intervalId);
        }
      }, 1000 / 60);
    }, delay * 1000);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [text, duration, delay]);

  return <span className={className}>{display}</span>;
}
```

3. ScrambleOnHover

Create a hover-triggered version that:

- Shows the original text at rest.
- Starts scrambling on `onMouseEnter`.
- Accepts `text`, `duration`, `className`, and `once` props.
- Does not restart while an animation is already running.
- Optionally plays only once when `once` is true.
- Stops and cleans up the interval on unmount.
- Does not run the animation when `prefers-reduced-motion: reduce` is active.
- Keeps the parent element's layout stable.

Use refs for the active interval, animation lock, and `hasPlayed` state. Use the same progressive left-to-right reveal algorithm as `ScrambleText`.

Required API shape:
```
type ScrambleOnHoverProps = {
  text: string;
  className?: string;
  duration?: number;
  once?: boolean;
};

export default function ScrambleOnHover(props: ScrambleOnHoverProps) {
  // Use useState for the displayed value.
  // Use useRef for intervalId, isAnimating, and hasPlayed.
  // Trigger the animation from onMouseEnter.
  // Return <span className={props.className}>{display}</span>.
}
```

4. RolloverText

Create a two-line rollover text effect that:

- Accepts `text`, `className`, `duration`, `direction`, `lineHeightClass`, and `playOnMount`.
- Renders two copies of the same text in a vertically stacked flex container.
- Clips the container with `overflow-hidden`.
- On hover, translates the stack by 50% so the duplicate copy rolls into view.
- Supports `direction="up"` and `direction="down"`.
- Supports `playOnMount` for use in preloaders.
- Accepts normal motion `div` props as well.
- Provides an `aria-label` with the actual text and marks the duplicate visual spans `aria-hidden`.

Use this implementation pattern:
```
"use client";

import { motion, type HTMLMotionProps, type Variants } from "motion/react";

type RolloverTextProps = HTMLMotionProps<"div"> & {
  text: string;
  duration?: number;
  direction?: "up" | "down";
  lineHeightClass?: string;
  playOnMount?: boolean;
};

export default function RolloverText({
  text,
  className = "",
  duration = 0.4,
  direction = "up",
  lineHeightClass = "h-8 leading-8",
  playOnMount = false,
  ...props
}: RolloverTextProps) {
  const movesUp = direction === "up";
  const variants: Variants = {
    initial: { y: movesUp ? "0%" : "-50%" },
    hover: { y: movesUp ? "-50%" : "0%" },
  };

  return (
    <motion.div
      {...props}
      className={`relative inline-block cursor-pointer overflow-hidden ${lineHeightClass} ${className}`}
      initial="initial"
      animate={playOnMount ? "hover" : undefined}
      whileHover="hover"
      aria-label={text}
    >
      <motion.div
        className="flex flex-col"
        variants={variants}
        transition={{ duration, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <span className={lineHeightClass} aria-hidden="true">{text}</span>
        <span className={lineHeightClass} aria-hidden="true">{text}</span>
      </motion.div>
    </motion.div>
  );
}
```

5. ScrollDown

Create a small client-only utility component that scrolls to a supplied vertical position when mounted or when the `height` prop changes:

```
"use client";

import { useEffect } from "react";

export default function ScrollDown({ height = 0 }: { height?: number }) {
  useEffect(() => {
    window.scrollTo({ top: height, behavior: "smooth" });
  }, [height]);

  return null;
}
```

6. Site preloader using ScrambleText

Create a client `SitePreloader` that:

- Uses `AnimatePresence` and a fading fixed overlay.
- Starts with `visible` set to false to avoid hydration mismatch.
- Sets `visible` to true inside `useEffect`.
- Hides itself after roughly 1450ms.
- Uses `ScrambleText` to reveal the full text `Caesar Construction`.
- Uses a black full-screen background and centered Inter bold text.
- Cleans up its timeout on unmount.
- Is rendered once near the top of the root layout.

Important hydration-safe pattern:
```
"use client";

const [visible, setVisible] = useState(false);

useEffect(() => {
  setVisible(true);
  const timeout = window.setTimeout(() => setVisible(false), 1450);
  return () => window.clearTimeout(timeout);
}, []);
```

Do not render random scramble characters from the initial component state. The initial state must be the final text, and the scramble must begin inside `useEffect`.

General implementation rules:

- Keep all browser-dependent effects in client components.
- Preserve semantic HTML and keyboard accessibility.
- Respect reduced motion for viewport and hover animations.
- Clear every timeout and interval in an effect cleanup.
- Avoid layout shift by keeping the text container dimensions stable.
- Do not animate huge box-shadows, filters, or full-page layout properties unnecessarily.
- Use transform and opacity for motion wherever possible.
- Preserve the project's existing Tailwind classes, font system, and animation library conventions.
- Return the created files and show where each component is imported and used.
```

## Current effect inventory

- `reveal-card.tsx` — staggered viewport reveal for cards.
- `ScrambleText.tsx` — automatic initial descramble text.
- `scrambleOnHover.tsx` — hover-triggered descramble text.
- `rolloverText.tsx` — duplicate-line vertical rollover text.
- `ScrollDown.tsx` — smooth scroll utility.
- `site-preloader.tsx` — full-page preloader built with `ScrambleText`.
