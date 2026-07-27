import { motion } from "framer-motion";
import { projects } from "../data/projects";
import Reveal from "../components/Reveal";

export default function Projects() {
  return (
    <div className="px-6 md:px-12 py-16">
      <Reveal>
        <p className="font-mono text-copper text-xs uppercase tracking-[0.2em] mb-4">
          Projects
        </p>
        <h1 className="font-display text-4xl md:text-6xl text-bone mb-14 max-w-2xl">
          Selected work, not everything.
        </h1>
      </Reveal>

      <div className="space-y-10">
        {projects.map((project, i) => (
          <Reveal key={project.slug} delay={i * 0.08}>
            <motion.article
              whileHover={{ x: 8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className={`relative border border-graphite/40 bg-surface p-6 md:p-10 ${
                i % 2 === 1 ? "md:ml-16" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-6 flex-wrap">
                <div>
                  <span className="font-mono text-copper text-xs">
                    {project.year} — {project.role}
                  </span>
                  <h2 className="font-display text-2xl md:text-3xl text-bone mt-2">
                    {project.title}
                  </h2>
                </div>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs uppercase tracking-[0.15em] text-bone-dim hover:text-copper-bright transition-colors shrink-0"
                  >
                    View →
                  </a>
                )}
              </div>

              <p className="text-bone-dim mt-4 max-w-2xl">{project.summary}</p>

              <div className="flex flex-wrap gap-2 mt-5">
                {project.stack.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[11px] uppercase tracking-wide px-3 py-1 border border-graphite/60 text-bone-dim"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <details className="mt-5 group">
                <summary className="font-mono text-xs uppercase tracking-[0.15em] text-copper cursor-pointer select-none">
                  Case study detail
                </summary>
                <p className="text-bone-dim text-sm mt-3 leading-relaxed">
                  {project.detail}
                </p>
              </details>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
