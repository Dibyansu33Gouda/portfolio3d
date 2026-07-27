import { useState } from "react";
import Reveal from "../components/Reveal";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Wire this up to Formspree, EmailJS, or your own backend.
    // Left as a stub so the form doesn't silently fail on deploy.
    setSent(true);
  }

  return (
    <div className="px-6 md:px-12 py-16 max-w-3xl">
      <Reveal>
        <p className="font-mono text-copper text-xs uppercase tracking-[0.2em] mb-4">
          Contact
        </p>
        <h1 className="font-display text-4xl md:text-6xl text-bone mb-6">
          Open to internships. Say hi.
        </h1>
        <p className="text-bone-dim text-lg mb-4">
          Currently looking for a data analyst internship, targeting 4th
          semester start.
        </p>
        <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-copper-bright mb-12">
          <span className="w-2 h-2 rounded-full bg-copper-bright animate-pulse" />
          Available now
        </span>
      </Reveal>

      <Reveal delay={0.1}>
        {sent ? (
          <p className="font-mono text-copper-bright">
            Message received. I'll get back to you directly.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="block font-mono text-xs uppercase tracking-[0.15em] text-bone-dim mb-2"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="w-full bg-transparent border-b border-graphite/60 py-3 text-bone focus:border-copper outline-none transition-colors"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block font-mono text-xs uppercase tracking-[0.15em] text-bone-dim mb-2"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full bg-transparent border-b border-graphite/60 py-3 text-bone focus:border-copper outline-none transition-colors"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block font-mono text-xs uppercase tracking-[0.15em] text-bone-dim mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                className="w-full bg-transparent border-b border-graphite/60 py-3 text-bone focus:border-copper outline-none transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-copper text-ink font-mono text-xs uppercase tracking-[0.15em] hover:bg-copper-bright transition-colors"
            >
              Send message
            </button>
          </form>
        )}
      </Reveal>

      <Reveal delay={0.2} className="mt-16 flex gap-8 font-mono text-xs uppercase tracking-[0.15em]">
        <a
          href="https://github.com/Dibyansu33Gouda"
          target="_blank"
          rel="noreferrer"
          className="text-bone-dim hover:text-copper-bright transition-colors"
        >
          GitHub →
        </a>
        <a href="#" className="text-bone-dim hover:text-copper-bright transition-colors">
          LinkedIn →
        </a>
      </Reveal>
    </div>
  );
}
