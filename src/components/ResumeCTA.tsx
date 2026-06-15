import { Download } from "lucide-react";
import { profile } from "@/data/site-content";

export function ResumeCTA() {
  return (
    <section className="py-20">
      <div className="section-shell flex flex-col items-start justify-between gap-6 border-y border-black/10 py-10 md:flex-row md:items-center">
        <div>
          <p className="eyebrow mb-3">Resume</p>
          <h2 className="text-balance text-3xl font-black leading-tight sm:text-4xl">
            Want the fast version? Grab the resume.
          </h2>
        </div>
        <a
          href={profile.resumePath}
          className="inline-flex items-center justify-center gap-2 bg-ink px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-ember"
        >
          Download resume
          <Download size={18} />
        </a>
      </div>
    </section>
  );
}
