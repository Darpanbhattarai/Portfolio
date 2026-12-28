import { ArrowDown, Download } from "lucide-react";
import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { Portrait } from "./portrait";
import { SunNow } from "./sun-now";
import { ButtonLink, GitHubIcon, LinkedInIcon } from "./ui";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

export function Hero() {
  return (
    <section className="relative flex min-h-svh flex-col overflow-hidden" aria-label="Introduction">
      <Portrait />
      <div className="shell relative flex flex-1 flex-col justify-end pb-8 pt-[44svh] lg:justify-center lg:pb-0 lg:pt-[72px]">
        <div className="max-w-[640px]">
          <h1 className="intro text-[clamp(2.75rem,6.6vw,6.25rem)] leading-[0.98] tracking-[-0.045em]" style={order(1)}>
            Hi, I&apos;m Darpan Bhattarai.
          </h1>
          <p className="intro mt-6 max-w-[24ch] font-display text-xl leading-snug tracking-[-0.02em] sm:text-2xl lg:max-w-none" style={order(3)}>
            Building intelligent solutions for real-world challenges.
          </p>
          <p className="intro mt-4 max-w-[52ch] leading-7 text-soft" style={order(4)}>
            AI postgraduate, software developer and technology enthusiast based in Darwin, Australia, passionate about
            transforming ideas into meaningful digital solutions.
          </p>
          <div className="intro mt-8 flex flex-wrap items-center gap-3" style={order(5)}>
            <ButtonLink href="/#work">
              Explore My Work <ArrowDown size={18} strokeWidth={1.5} aria-hidden="true" />
            </ButtonLink>
            {site.cv ? (
              <ButtonLink href={site.cv} variant="secondary" download>
                Download CV <Download size={18} strokeWidth={1.5} aria-hidden="true" />
              </ButtonLink>
            ) : (
              <ButtonLink href="/#contact" variant="secondary">Request my CV</ButtonLink>
            )}
            <div className="flex">
              <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="grid size-12 place-items-center text-soft transition-colors hover:text-text">
                <LinkedInIcon />
              </a>
              <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="grid size-12 place-items-center text-soft transition-colors hover:text-text">
                <GitHubIcon />
              </a>
            </div>
          </div>
        </div>
      </div>
      <p className="shell intro relative pb-6 text-sm text-muted lg:absolute lg:inset-x-0 lg:bottom-0" style={order(7)}>
        <SunNow />
      </p>
    </section>
  );
}
