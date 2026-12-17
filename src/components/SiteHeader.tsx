import Link from "next/link";

// Add a link here as each slice adds its page (Services, Hours, Barbers, Contact).
const NAV_LINKS: { href: string; label: string }[] = [{ href: "/", label: "Home" }];

export function SiteHeader() {
  return (
    <header className="border-b border-white/10 bg-ink text-cream">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold tracking-wide">
          Ponga Barbers
        </Link>
        <nav aria-label="Main">
          <ul className="flex gap-5 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-brass">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
