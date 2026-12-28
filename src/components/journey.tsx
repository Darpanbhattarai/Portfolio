"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { journey } from "@/content/profile";
import { Reveal } from "./motion";

/** A timeline whose line fills as you read down it. */
export function Journey() {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  return (
    <ol ref={list} className="relative">
      <span className="absolute bottom-0 left-[5px] top-2 w-0.5 bg-line" aria-hidden="true" />
      <motion.span style={{ scaleY }} className="absolute bottom-0 left-[5px] top-2 w-0.5 origin-top bg-accent" aria-hidden="true" />
      {journey.map((entry) => (
        <li key={entry.title} className="relative pb-14 pl-10 last:pb-0">
          <span
            aria-hidden="true"
            className={`absolute left-0 top-2 size-3 rounded-full border-2 ${entry.state === "Upcoming" ? "border-muted bg-ink" : "border-text bg-text"}`}
          />
          <Reveal>
            <p className="text-sm leading-7 text-muted">
              {entry.kind}, {entry.state.toLowerCase()}{entry.dates ? `, ${entry.dates}` : ""}
            </p>
            <h3 className="mt-1 text-2xl leading-8 tracking-[-0.03em] sm:text-[1.75rem] sm:leading-9">{entry.title}</h3>
            {entry.place && <p className="mt-1">{entry.place}</p>}
            <p className="mt-3 max-w-[52ch] leading-7 text-soft">{entry.text}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
