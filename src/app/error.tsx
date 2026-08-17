"use client";

import { useEffect } from "react";
import { CONTACT_EMAIL } from "@/components/Footer";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="mx-auto max-w-(--space-content-max) px-6 py-(--space-section-y) text-center">
      <h1 className="font-display text-3xl font-medium">Something went wrong</h1>
      <p className="mt-4 text-fg-muted">
        Try again, or reach me directly at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent underline underline-offset-4">
          {CONTACT_EMAIL}
        </a>
        .
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 rounded-full bg-accent px-5 py-2 text-sm font-medium text-accent-fg"
      >
        Try again
      </button>
    </section>
  );
}
