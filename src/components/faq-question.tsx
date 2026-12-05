"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState, type ReactNode } from "react";

export function FaqQuestion({ question, children }: { question: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const reduceMotion = useReducedMotion();
  const transition = { duration: reduceMotion ? 0 : 0.2 };

  return (
    <div>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-start text-base font-semibold focus-visible:outline-2 focus-visible:outline-primary"
          onClick={() => setOpen(!open)}
        >
          {question}
          <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center text-xl">
            <AnimatePresence initial={false}>
              <motion.span
                key={open ? "minus" : "plus"}
                className="col-start-1 row-start-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={transition}
              >
                {open ? "−" : "+"}
              </motion.span>
            </AnimatePresence>
          </span>
        </button>
      </h3>
      <motion.div
        id={id}
        aria-hidden={!open}
        inert={!open}
        className="overflow-hidden"
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={transition}
      >
        {children}
      </motion.div>
    </div>
  );
}
