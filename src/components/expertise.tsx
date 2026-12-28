"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import { expertise } from "@/content/profile";
import { ease } from "./motion";

/** Tabs for the three areas. Choosing a skill explains it in plain English. */
export function Expertise() {
  const [area, setArea] = useState(0);
  const [skill, setSkill] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = expertise[area];

  const choose = (index: number) => {
    setArea(index);
    setSkill(0);
  };
  const onKeyDown = (event: React.KeyboardEvent) => {
    const last = expertise.length - 1;
    const next = {
      ArrowDown: area === last ? 0 : area + 1,
      ArrowRight: area === last ? 0 : area + 1,
      ArrowUp: area === 0 ? last : area - 1,
      ArrowLeft: area === 0 ? last : area - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    choose(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="mt-12 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-8">
      <div role="tablist" aria-label="Areas of expertise" onKeyDown={onKeyDown} className="flex flex-col lg:col-span-4">
        {expertise.map((item, index) => {
          const active = index === area;
          return (
            <button
              key={item.id}
              ref={(node) => { tabs.current[index] = node; }}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={active}
              aria-controls="skill-panel"
              tabIndex={active ? 0 : -1}
              onClick={() => choose(index)}
              className={`relative border-l py-4 pl-6 text-left transition-colors duration-200 ${active ? "border-line text-text" : "border-line text-muted hover:text-text"}`}
            >
              {active && <motion.span layoutId="area" className="absolute inset-y-0 -left-px w-0.5 bg-accent" transition={{ duration: 0.4, ease }} />}
              <span className="block font-display text-xl font-medium tracking-[-0.02em]">{item.name}</span>
              <span className="mt-1 block text-[0.9375rem] leading-6 text-muted">{item.summary}</span>
            </button>
          );
        })}
      </div>

      <div id="skill-panel" role="tabpanel" aria-labelledby={`tab-${current.id}`} className="lg:col-span-7 lg:col-start-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul key={current.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22, ease }}>
            {current.skills.map((item, index) => {
              const active = index === skill;
              return (
                <li key={item.name} className="border-b border-line first:border-t">
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSkill(index)}
                    onPointerEnter={(event) => event.pointerType === "mouse" && setSkill(index)}
                    onFocus={() => setSkill(index)}
                    className="grid w-full items-baseline gap-x-8 gap-y-2 py-4 text-left sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"
                  >
                    <span className={`font-display text-2xl font-medium tracking-[-0.03em] transition-colors duration-200 sm:text-[1.75rem] sm:leading-9 ${active ? "text-text" : "text-muted"}`}>
                      {item.name}
                    </span>
                    {/* Always takes its space on larger screens, so rows never jump. */}
                    <span className={`text-[0.9375rem] leading-6 text-soft transition-opacity duration-200 sm:min-h-12 ${active ? "opacity-100" : "max-sm:hidden sm:opacity-0"}`}>
                      {item.plain}
                    </span>
                  </button>
                </li>
              );
            })}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}
