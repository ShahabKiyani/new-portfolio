import { ArrowRight, Download, MapPin } from "lucide-react";
import Image from "next/image";
import { metrics, profile } from "@/data/site-content";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[76svh] items-center overflow-hidden border-b border-black/10 pt-20"
    >
      <div className="pointer-events-none absolute inset-y-0 right-[-42%] block w-[108%] md:right-0 md:w-[48%]">
        <Image
          src={profile.avatar}
          alt="Shahab Kiyani"
          fill
          priority
          sizes="48vw"
          className="hero-image-mask h-full w-full object-cover object-center opacity-10 md:opacity-20"
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-24 border-t border-black/10 bg-[linear-gradient(135deg,rgba(33,98,81,0.12),rgba(20,116,140,0.12)_45%,rgba(200,79,47,0.12))]" />

      <div className="section-shell relative z-10 grid gap-12 pb-14 md:grid-cols-[1fr_420px] md:items-center md:pb-20">
        <div className="max-w-4xl reveal">
          <p className="eyebrow mb-5">{profile.eyebrow}</p>
          <h1 className="text-balance text-6xl font-black leading-[0.95] tracking-normal sm:text-7xl lg:text-8xl">
            {profile.name}
          </h1>
          <p className="mt-7 max-w-3xl text-balance text-xl leading-8 text-ink/78 sm:text-2xl">
            {profile.headline}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 bg-ink px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-moss"
            >
              View projects
              <ArrowRight size={18} />
            </a>
            <a
              href={profile.resumePath}
              className="inline-flex items-center justify-center gap-2 border border-black/15 bg-white px-5 py-3 text-sm font-bold transition hover:-translate-y-0.5 hover:border-ember/50"
            >
              Download resume
              <Download size={18} />
            </a>
          </div>
          <p className="mt-20 inline-flex translate-y-10 items-center gap-2 text-sm text-ink/65">
            <MapPin size={20} />
            {profile.location}
          </p>
        </div>

        <div className="hidden grid-cols-2 gap-3 md:grid">
          {metrics.map((metric, index) => (
            <div
              key={metric.label}
              className="border border-black/10 bg-white/90 p-4 shadow-edge backdrop-blur reveal"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <p className="text-3xl font-black">{metric.value}</p>
              <p className="mt-2 text-sm leading-5 text-ink/68">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
