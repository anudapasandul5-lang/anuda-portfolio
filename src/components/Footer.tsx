export const CONTACT_EMAIL = "anudapasandul5@gmail.com";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-(--space-content-max) flex-col gap-2 px-6 py-8 text-sm text-fg-muted sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {new Date().getFullYear()} Anuda Pasandul</p>
        <a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors hover:text-fg">
          {CONTACT_EMAIL}
        </a>
      </div>
    </footer>
  );
}
