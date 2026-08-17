import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-(--space-content-max) px-6 py-(--space-section-y) text-center">
      <h1 className="font-display text-3xl font-medium">Page not found</h1>
      <p className="mt-4 text-fg-muted">
        That page doesn&apos;t exist.{" "}
        <Link href="/" className="text-accent underline underline-offset-4">
          Back to the homepage
        </Link>
        .
      </p>
    </section>
  );
}
