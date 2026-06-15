import { leadership } from "@/data/site-content";
import { SectionHeading } from "@/components/SectionHeading";

export function Leadership() {
  return (
    <section id="leadership" className="border-y border-black/10 bg-ink py-24 text-white">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Leadership"
          title="Technical work strengthened by communication and community."
          description="These roles show the people-facing side of my work: mentoring, event building, support, public speaking, and calm execution under responsibility."
        />

        <div className="grid gap-4 md:grid-cols-3">
          {leadership.map((item) => (
            <article
              key={item.title}
              className="border border-white/15 bg-white/[0.06] p-6"
            >
              <p className="text-sm font-bold text-[#e0b43a]">{item.dates}</p>
              <h3 className="mt-4 text-2xl font-black leading-tight">{item.title}</h3>
              <p className="mt-2 text-sm font-bold text-white/68">{item.organization}</p>
              <p className="mt-5 leading-7 text-white/72">{item.summary}</p>
              <ul className="mt-5 grid gap-2">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-sm leading-6 text-white/68">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#e0b43a]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
