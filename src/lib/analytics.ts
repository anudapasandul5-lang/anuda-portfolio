type AnalyticsEvent = "cta_click" | "form_submit";

// Stub until Netlify Analytics (or equivalent) is connected in Phase 0's
// dashboard step — call sites (CTA, LeadForm) are wired now so instrumentation
// isn't a follow-up task once a provider exists.
export function track(event: AnalyticsEvent, data?: Record<string, string>) {
  if (typeof window === "undefined") return;
  if (process.env.NODE_ENV !== "production") {
    console.debug("[analytics]", event, data ?? {});
    return;
  }
  window.dispatchEvent(new CustomEvent(`analytics:${event}`, { detail: data }));
}
