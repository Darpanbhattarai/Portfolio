import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col gap-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {site.name}. Darwin, Australia.</p>
        <ul className="flex gap-6">
          <li><a className="py-2 transition-colors hover:text-text" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a className="py-2 transition-colors hover:text-text" href={site.github} target="_blank" rel="noreferrer">GitHub</a></li>
          <li><Link className="py-2 transition-colors hover:text-text" href="/#contact">Contact</Link></li>
        </ul>
      </div>
    </footer>
  );
}
