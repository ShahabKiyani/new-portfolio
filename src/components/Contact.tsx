import { Code2, Mail, Network, Send } from "lucide-react";
import { contact, profile } from "@/data/site-content";
import { SectionHeading } from "@/components/SectionHeading";

export function Contact() {
  const formAction = contact.formEndpoint || `mailto:${contact.email}`;
  const method = contact.formEndpoint ? "POST" : "POST";

  return (
    <section id="contact" className="border-t border-black/10 bg-white py-24">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Let’s build, collaborate, or talk through an opportunity."
            description="The fastest path is email, but LinkedIn and GitHub are here too."
          />

          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 border border-black/15 px-4 py-3 text-sm font-bold transition hover:border-ember/50 hover:bg-paper"
            >
              <Mail size={17} />
              {contact.email}
            </a>
            <a
              href={profile.links[0].href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-black/15 px-4 py-3 text-sm font-bold transition hover:border-moss/50 hover:bg-paper"
            >
              <Code2 size={17} />
              GitHub
            </a>
            <a
              href={profile.links[1].href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-black/15 px-4 py-3 text-sm font-bold transition hover:border-tide/50 hover:bg-paper"
            >
              <Network size={17} />
              LinkedIn
            </a>
          </div>
        </div>

        <form
          action={formAction}
          method={method}
          encType={contact.formEndpoint ? undefined : "text/plain"}
          className="grid gap-4 border border-black/10 bg-paper p-6 shadow-edge"
        >
          <input type="hidden" name="_subject" value="Portfolio contact from shahabkiyani.com" />
          <label className="grid gap-2 text-sm font-bold text-ink/72">
            Name
            <input
              required
              name="name"
              type="text"
              className="border border-black/15 bg-white px-4 py-3 text-base font-normal outline-none transition focus:border-moss"
              placeholder="Your name"
            />
          </label>
          <label className="grid gap-2 text-sm font-bold text-ink/72">
            Email
            <input
              required
              name="email"
              type="email"
              className="border border-black/15 bg-white px-4 py-3 text-base font-normal outline-none transition focus:border-moss"
              placeholder="you@example.com"
            />
          </label>
          <label className="grid gap-2 text-sm font-bold text-ink/72">
            Message
            <textarea
              required
              name="message"
              rows={5}
              className="resize-none border border-black/15 bg-white px-4 py-3 text-base font-normal outline-none transition focus:border-moss"
              placeholder="Tell me what you are working on."
            />
          </label>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 bg-ink px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-moss"
          >
            Send message
            <Send size={17} />
          </button>
          {!contact.formEndpoint ? (
            <p className="text-sm leading-6 text-ink/60">
              This form opens your email client by default. Add a form endpoint in
              `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` to make it submit through a hosted
              form provider.
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
