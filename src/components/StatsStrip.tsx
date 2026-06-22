import { metrics } from "@/data/site-content";

export function StatsStrip() {
  return (
    <>
      <section className="border-b border-black/10 bg-white/60 py-5 md:hidden">
        <div className="section-shell grid auto-cols-[minmax(170px,1fr)] grid-flow-col gap-3 overflow-x-auto pb-1">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="border border-black/10 bg-white p-4 shadow-edge"
            >
              <p className="text-3xl font-black">{metric.value}</p>
              <p className="mt-2 text-sm leading-5 text-ink/68">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
