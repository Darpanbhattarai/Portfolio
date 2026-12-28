import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ViewTransition } from "react";
import { projects, statusMeaning, type Project, type ProjectStatus } from "@/content/projects";
import { Cover } from "./covers";
import { Reveal } from "./motion";
import { Status } from "./ui";

/** Column spans on wide screens, repeated for any number of projects. */
const spans = ["lg:col-span-12", "lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7", "lg:col-span-12"];

export function Work() {
  return (
    <section id="work" className="border-y border-line bg-surface">
      <div className="section shell">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="title max-w-[16ch]">From small business admin to tomato leaves</h2>
          <dl className="grid gap-x-8 gap-y-3 text-sm sm:grid-cols-[auto_auto]">
            {(Object.keys(statusMeaning) as ProjectStatus[]).map((status) => (
              <div key={status} className="contents">
                <dt><Status status={status} /></dt>
                <dd className="-mt-2 pl-5 text-muted sm:mt-0 sm:pl-0">{statusMeaning[status]}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <div className="mt-12 grid gap-x-6 gap-y-14 lg:mt-20 lg:grid-cols-12 lg:gap-y-20">
          {projects.map((project, index) => (
            <Reveal key={project.slug} className={spans[index % spans.length]}>
              <ProjectCard project={project} wide={spans[index % spans.length] === "lg:col-span-12"} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, wide }: { project: Project; wide: boolean }) {
  return (
    <Link href={`/work/${project.slug}`} className="card group block focus-visible:rounded-card">
      <ViewTransition name={`cover-${project.slug}`} share="cover" default="none">
        <div className={`aspect-[16/10] overflow-hidden rounded-card border border-line bg-ink transition-colors duration-300 group-hover:border-line-strong ${wide ? "md:aspect-[21/8]" : "lg:aspect-auto lg:h-[400px]"}`}>
          <Cover kind={project.cover} />
        </div>
      </ViewTransition>
      <div className={`mt-6 ${wide ? "lg:grid lg:grid-cols-12 lg:gap-6" : ""}`}>
        <div className={wide ? "lg:col-span-6" : ""}>
          <Status status={project.status} />
          <h3 className="mt-2 text-2xl leading-8 tracking-[-0.03em] sm:text-[1.75rem] sm:leading-9">
            {project.title}
            {project.descriptor && <span className="block text-muted">{project.descriptor}</span>}
          </h3>
        </div>
        <div className={wide ? "lg:col-span-5 lg:col-start-8 lg:pt-7" : ""}>
          <p className="mt-3 max-w-[52ch] leading-7 text-soft">{project.summary}</p>
          <p className="mt-4 inline-flex items-center gap-2 text-[0.9375rem] font-medium">
            Read the case study
            <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" className="transition-transform duration-200 ease-out group-hover:translate-x-1" />
          </p>
        </div>
      </div>
    </Link>
  );
}
