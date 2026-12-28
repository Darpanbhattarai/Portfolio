import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Expertise } from "@/components/expertise";
import { Hero } from "@/components/hero";
import { Journey } from "@/components/journey";
import { Reveal } from "@/components/motion";
import { Work } from "@/components/work";
import { site, siteUrl } from "@/content/site";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: siteUrl,
  description: site.description,
  address: { "@type": "PostalAddress", addressLocality: "Darwin", addressRegion: "NT", addressCountry: "AU" },
  affiliation: { "@type": "CollegeOrUniversity", name: "Charles Darwin University" },
  knowsAbout: ["Artificial intelligence", "Machine learning", "Software development", "AI automation"],
  sameAs: [site.linkedin, site.github],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <Hero />
      <About />
      <section id="expertise" className="shell pb-[clamp(88px,12vw,168px)]">
        <Reveal>
          <h2 className="title max-w-[16ch]">What I work with, in plain English</h2>
        </Reveal>
        <Expertise />
      </section>
      <Work />
      <section id="journey" className="section shell grid gap-16 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <h2 className="title max-w-[10ch] lg:sticky lg:top-28">From building systems to teaching them</h2>
        </Reveal>
        <div className="lg:col-span-6 lg:col-start-7">
          <Journey />
        </div>
      </section>
      <Contact />
    </>
  );
}
