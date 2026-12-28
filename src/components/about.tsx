import { about } from "@/content/profile";
import { Reveal } from "./motion";

export function About() {
  return (
    <section id="about" className="section shell">
      <Reveal>
        <h2 className="title max-w-[18ch]">{about.heading}</h2>
      </Reveal>
      <div className="mt-12 grid gap-16 lg:mt-20 lg:grid-cols-12 lg:gap-8">
        <Reveal className="space-y-6 text-lg leading-8 text-soft lg:col-span-6">
          {about.paragraphs.map((text) => <p key={text}>{text}</p>)}
        </Reveal>
        <Reveal className="lg:col-span-5 lg:col-start-8" delay={0.1}>
          <h3 className="text-xl tracking-[-0.02em]">What I work by</h3>
          <dl className="mt-6 border-t border-line">
            {about.principles.map((item) => (
              <div key={item.title} className="border-b border-line py-6">
                <dt className="font-medium">{item.title}</dt>
                <dd className="mt-2 leading-7 text-soft">{item.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
      <Reveal className="mt-20 lg:mt-32">
        <p className="max-w-[30ch] font-display text-[clamp(1.625rem,3.2vw,2.75rem)] leading-[1.2] tracking-[-0.03em]">{about.ambition}</p>
      </Reveal>
    </section>
  );
}
