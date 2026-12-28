import { ButtonLink } from "@/components/ui";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="shell flex min-h-svh flex-col items-start justify-center">
      <h1 className="title">This page isn&apos;t here</h1>
      <p className="mb-8 mt-6 text-lg text-soft">The link may be old, or the address may have a typo.</p>
      <ButtonLink href="/">Go to the home page</ButtonLink>
    </section>
  );
}
