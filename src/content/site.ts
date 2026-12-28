/**
 * Everything about you that appears in more than one place.
 * Leave a value as null until you have it: the site adapts.
 */
export const site = {
  name: "Darpan Bhattarai",
  title: "Darpan Bhattarai | AI and software in Darwin",
  description:
    "AI postgraduate, software developer and technology enthusiast based in Darwin, Australia. Projects in AI automation, web development and computer vision.",
  location: "Darwin, Northern Territory, Australia",

  /** Shown publicly in the contact section. */
  email: "darpanbhattarai.1@gmail.com" as string | null,

  /** TODO: put your CV at public/darpan-bhattarai-cv.pdf, then set this to "/darpan-bhattarai-cv.pdf" */
  cv: null as string | null,

  linkedin: "https://www.linkedin.com/in/darpan-bhattarai-b4351b230/",
  github: "https://github.com/Darpanbhattarai",
};

/** Public address, used for SEO and share images. Set NEXT_PUBLIC_SITE_URL as a build variable. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

/** Notes about missing material show while developing and never on the live site. */
export const showDrafts =
  process.env.NODE_ENV === "development" || process.env.NEXT_PUBLIC_SHOW_DRAFTS === "true";

export const navigation = [
  { label: "About", href: "/#about" },
  { label: "Expertise", href: "/#expertise" },
  { label: "Work", href: "/#work" },
  { label: "Journey", href: "/#journey" },
  { label: "Contact", href: "/#contact" },
];
