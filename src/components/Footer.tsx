import { profile } from "@/data/site-content";

export function Footer() {
  return (
    <footer className="bg-ink py-8 text-white">
      <div className="section-shell flex flex-col justify-between gap-4 text-sm text-white/68 sm:flex-row">
        <p>© 2026 {profile.name}. Built with Next.js and Tailwind CSS.</p>
        <div className="flex gap-5">
          {profile.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a href={`mailto:${profile.email}`} className="transition hover:text-white">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
