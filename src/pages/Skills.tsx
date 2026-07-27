import { motion } from "framer-motion";
import { skillGroups } from "../data/skills";
import Reveal from "../components/Reveal";

export default function Skills() {
  return (
    <div className="px-6 md:px-12 py-16">
      <Reveal>
        <p className="font-mono text-copper text-xs uppercase tracking-[0.2em] mb-4">
          Skills
        </p>
        <h1 className="font-display text-4xl md:text-6xl text-bone mb-14 max-w-2xl">
          Ranked by how much I'd trust myself under pressure.
        </h1>
      </Reveal>

      <div className="space-y-16">
        {skillGroups.map((group, gi) => (
          <Reveal key={group.tier} delay={gi * 0.08}>
            <div className="flex flex-col md:flex-row gap-6 md:gap-12 border-t border-graphite/40 pt-8">
              <div className="md:w-64 shrink-0">
                <span className="font-mono text-copper text-sm">
                  {group.tier}
                </span>
                <h2 className="font-display text-2xl text-bone mt-1">
                  {group.label}
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill, si) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -3, borderColor: "#c17a4d" }}
                    transition={{ duration: 0.3, delay: si * 0.04 }}
                    className="px-4 py-2 font-mono text-sm text-bone-dim border border-graphite/60 bg-surface cursor-default transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
