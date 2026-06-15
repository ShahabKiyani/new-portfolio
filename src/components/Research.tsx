import { FlaskConical } from "lucide-react";
import { research } from "@/data/site-content";
import { SectionHeading } from "@/components/SectionHeading";

export function Research() {
  return (
    <section id="research" className="py-24">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <SectionHeading
          eyebrow="Research"
          title={research.title}
          description={research.description}
        />

        <div className="border border-black/10 bg-white p-6 shadow-edge">
          <div className="flex items-center gap-3">
            <span className="grid size-12 place-items-center bg-tide-soft text-tide">
              <FlaskConical size={22} />
            </span>
            <div>
              <p className="text-sm font-bold text-tide">Methods and evaluation</p>
              <p className="text-sm text-ink/60">Built for measurable comparison.</p>
            </div>
          </div>

          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            {research.methods.map((method) => (
              <div
                key={method}
                className="border border-black/10 bg-paper px-4 py-3 text-sm font-bold text-ink/72"
              >
                {method}
              </div>
            ))}
          </div>

          <p className="mt-6 font-serif text-xl leading-8 text-ink/76">
            {research.outcome}
          </p>
        </div>
      </div>
    </section>
  );
}
