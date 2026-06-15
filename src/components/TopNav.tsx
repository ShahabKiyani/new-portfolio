import { Code2, Mail, Network } from "lucide-react";
import { profile } from "@/data/site-content";

const navItems = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Research", href: "#research" },
  { label: "Contact", href: "#contact" },
];

export function TopNav() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-black/10 bg-paper/85 backdrop-blur-xl">
      <nav className="section-shell flex h-16 items-center justify-between gap-4">
        <a href="#top" className="text-sm font-bold">
          Shahab Kiyani
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-ink/70 transition hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="mailto:skiyani109@gmail.com"
            aria-label="Email Shahab"
            className="grid size-9 place-items-center border border-black/10 bg-white shadow-edge transition hover:-translate-y-0.5 hover:border-ember/40"
          >
            <Mail size={17} />
          </a>
          <a
            href={profile.links[0].href}
            target="_blank"
            rel="noreferrer"
            aria-label="Open Shahab's GitHub"
            className="grid size-9 place-items-center border border-black/10 bg-white shadow-edge transition hover:-translate-y-0.5 hover:border-moss/40"
          >
            <Code2 size={17} />
          </a>
          <a
            href={profile.links[1].href}
            target="_blank"
            rel="noreferrer"
            aria-label="Open Shahab's LinkedIn"
            className="grid size-9 place-items-center border border-black/10 bg-white shadow-edge transition hover:-translate-y-0.5 hover:border-tide/40"
          >
            <Network size={17} />
          </a>
        </div>
      </nav>
    </header>
  );
}
