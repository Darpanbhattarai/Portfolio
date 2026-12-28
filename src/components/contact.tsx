import { ArrowUpRight } from "lucide-react";
import { collaboration } from "@/content/profile";
import { site } from "@/content/site";
import { ContactForm } from "./contact-form";
import { Reveal } from "./motion";
import { Draft } from "./ui";

export function Contact() {
  const links = [
    ...(site.email ? [{ label: "Email", value: site.email, href: `mailto:${site.email}` }] : []),
    { label: "LinkedIn", value: "darpan-bhattarai", href: site.linkedin },
    { label: "GitHub", value: "Darpanbhattarai", href: site.github },
  ];

  return (
    <section id="contact" className="border-t border-line">
      <div className="section shell grid gap-16 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <h2 className="title max-w-[12ch]">Have a real problem to solve?</h2>
          <p className="mt-6 max-w-[42ch] text-lg leading-8 text-soft">Tell me what you&apos;re working on. I&apos;m interested in:</p>
          <ul className="mt-4 space-y-2 leading-7">
            {collaboration.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <dl className="mt-12 border-t border-line">
            {links.map((link) => (
              <div key={link.label} className="flex items-center justify-between gap-6 border-b border-line py-4">
                <dt className="text-muted">{link.label}</dt>
                <dd className="min-w-0">
                  <a href={link.href} className="group inline-flex max-w-full items-center gap-2 underline-offset-4 hover:underline" {...(link.label !== "Email" && { target: "_blank", rel: "noreferrer" })}>
                    <span className="truncate">{link.value}</span>
                    <ArrowUpRight size={18} strokeWidth={1.5} className="shrink-0 text-muted" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            ))}
            <div className="flex items-start justify-between gap-6 border-b border-line py-4">
              <dt className="text-muted">Location</dt>
              <dd className="text-right">{site.location}</dd>
            </div>
          </dl>
          {!site.cv && (
            <Draft className="mt-6">
              <p>Add your CV in src/content/site.ts. The CV button in the hero becomes “Download CV”.</p>
            </Draft>
          )}
        </Reveal>
        <Reveal className="lg:col-span-6 lg:col-start-7 lg:pt-3" delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
