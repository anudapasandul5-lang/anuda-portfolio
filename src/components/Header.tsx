import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-(--space-content-max) items-center justify-between px-6 py-4">
        <Link href="/" className="font-display text-lg font-medium tracking-tight">
          Anuda Pasandul
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/#work" className="text-sm text-fg-muted transition-colors hover:text-fg">
            Work
          </Link>
          <Link href="/#pricing" className="text-sm text-fg-muted transition-colors hover:text-fg">
            Pricing
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
