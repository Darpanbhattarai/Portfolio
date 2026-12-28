import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Cover } from "@/components/covers";
import { buttonStyles, Draft, GitHubIcon, Status } from "@/components/ui";
import { getProject, projects, statusMeaning } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const title = project.descriptor ? `${project.title}: ${project.descriptor}` : project.title;
  return { title, description: project.summary, openGraph: { title, description: project.summary, type: "article" } };
}

export default async function CaseStudy({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const built = project.status === "Completed";
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article className="pt-[72px]">
      <header className="shell pb-12 pt-10 lg:pb-16 lg:pt-16">
        <Link href="/#work" className="-ml-1 inline-flex h-11 items-center gap-2 text-[0.9375rem] text-soft transition-colors hover:text-text">
          <ArrowLeft size={18} strokeWidth={1.5} aria-hidden="true" /> All work
        </Link>
        <h1 className="title mt-6 max-w-[18ch]">
          {project.title}
          {project.descriptor && <span className="block text-muted">{project.descriptor}</span>}
        </h1>
        <p className="mt-6 max-w-[54ch] text-lg leading-8 text-soft">{project.summary}</p>
      </header>

      <figure className="shell">
        <ViewTransition name={`cover-${project.slug}`} share="cover" default="none">
          <div className="group card aspect-[16/10] overflow-hidden rounded-card border border-line bg-surface md:aspect-[21/9]">
            <Cover kind={project.cover} />
          </div>
        </ViewTransition>
        <figcaption className="mt-3 text-sm text-muted">{project.coverNote}</figcaption>
      </figure>

      <div className="shell grid gap-16 py-20 lg:grid-cols-12 lg:gap-8 lg:py-28">
        <aside className="lg:col-span-4">
          <dl className="space-y-8 lg:sticky lg:top-28">
            <div>
              <dt className="text-sm text-muted">Status</dt>
              <dd className="mt-2"><Status status={project.status} /><span className="mt-1 block text-sm text-muted">{statusMeaning[project.status]}</span></dd>
            </div>
            <div>
              <dt className="text-sm text-muted">{project.status === "Business concept" ? "Technologies considered" : "Technologies"}</dt>
              <dd className="mt-2"><ul className="space-y-1 leading-7">{project.technologies.map((name) => <li key={name}>{name}</li>)}</ul></dd>
            </div>
            {(project.live || project.github) && (
              <div>
                <dt className="sr-only">Links</dt>
                <dd className="flex flex-wrap gap-3">
                  {project.live && <a href={project.live} target="_blank" rel="noreferrer" className={buttonStyles.primary}>Visit site <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" /></a>}
                  {project.github && <a href={project.github} target="_blank" rel="noreferrer" className={buttonStyles.secondary}><GitHubIcon /> View code</a>}
                </dd>
              </div>
            )}
          </dl>
        </aside>

        <div className="space-y-16 lg:col-span-7 lg:col-start-6">
          <Section title="Overview"><p>{project.overview}</p></Section>
          <Section title="The problem"><p>{project.problem}</p></Section>
          <Section title={built ? "The solution" : "The proposed solution"}>
            <ol className="border-t border-line">
              {project.solution.map((step) => <li key={step} className="border-b border-line py-5">{step}</li>)}
            </ol>
          </Section>
          {project.screenshots.length > 0 && (
            <Section title="Screenshots">
              <div className="space-y-8">
                {project.screenshots.map((shot) => (
                  <figure key={shot.src}>
                    <Image {...shot} alt={shot.alt} sizes="(min-width: 1024px) 58vw, 100vw" className="h-auto w-full rounded-card border border-line" />
                    {shot.caption && <figcaption className="mt-3 text-sm text-muted">{shot.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            </Section>
          )}
          <Section title="Outcomes"><p>{project.outcomes}</p></Section>
          <Section title="Lessons learned"><p>{project.lessons}</p></Section>
          <Draft>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {project.todo.map((item) => <li key={item}>{item}</li>)}
              {project.screenshots.length === 0 && <li>Screenshots go in public/work and src/content/projects.ts</li>}
            </ul>
          </Draft>
        </div>
      </div>

      <Link href={`/work/${next.slug}`} className="group block border-t border-line transition-colors duration-300 hover:bg-surface">
        <span className="shell flex items-center justify-between gap-6 py-12 lg:py-16">
          <span>
            <span className="text-sm text-muted">Next project</span>
            <span className="mt-2 block font-display text-3xl font-medium tracking-[-0.03em] sm:text-4xl">{next.title}</span>
          </span>
          <ArrowRight size={32} strokeWidth={1.25} aria-hidden="true" className="shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1" />
        </span>
      </Link>
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-2xl tracking-[-0.03em] sm:text-3xl">{title}</h2>
      <div className="mt-5 text-lg leading-8 text-soft">{children}</div>
    </section>
  );
}
