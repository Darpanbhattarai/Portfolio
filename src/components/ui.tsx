import Link from "next/link";
import { showDrafts } from "@/content/site";
import type { ProjectStatus } from "@/content/projects";

const base =
  "inline-flex h-12 items-center justify-center gap-2 rounded-control px-5 text-[0.9375rem] font-medium transition-[background-color,border-color,transform] duration-200 active:scale-[0.98]";
const styles = {
  primary: `${base} bg-text text-ink hover:bg-[#dcd9d6]`,
  secondary: `${base} border border-line-strong text-text hover:border-muted hover:bg-raised`,
};

export function ButtonLink({ href, variant = "primary", children, download }: { href: string; variant?: keyof typeof styles; children: React.ReactNode; download?: boolean }) {
  const Tag = download ? "a" : Link;
  return (
    <Tag href={href} className={styles[variant]} {...(download ? { download: true } : {})}>
      {children}
    </Tag>
  );
}
export const buttonStyles = styles;

/** Filled, half and empty marks, so status never relies on colour alone. */
export function Status({ status }: { status: ProjectStatus }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap text-sm text-soft">
      <svg viewBox="0 0 12 12" className="size-3 text-accent" aria-hidden="true">
        <circle cx="6" cy="6" r="5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        {status === "Completed" && <circle cx="6" cy="6" r="5" fill="currentColor" />}
        {status === "Ongoing" && <path d="M6 1a5 5 0 0 1 0 10Z" fill="currentColor" />}
      </svg>
      {status}
    </span>
  );
}

/** A private note about missing material. Renders nothing on the live site. */
export function Draft({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  if (!showDrafts) return null;
  return (
    <div className={`rounded-control border border-dashed border-line-strong p-4 text-sm leading-6 text-soft ${className}`}>
      <p className="font-medium text-text">Draft note, hidden on the live site</p>
      {children}
    </div>
  );
}

export function GitHubIcon({ className = "size-[18px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.64 1.59.24 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

export function LinkedInIcon({ className = "size-[18px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}
