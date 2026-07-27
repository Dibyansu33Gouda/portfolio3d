import Reveal from "../components/Reveal";

export default function About() {
  return (
    <div className="px-6 md:px-12 py-16 max-w-4xl">
      <Reveal>
        <p className="font-mono text-copper text-xs uppercase tracking-[0.2em] mb-4">
          About
        </p>
        <h1 className="font-display text-4xl md:text-6xl text-bone mb-10">
          I like data that argues back.
        </h1>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="space-y-6 text-bone-dim text-lg leading-relaxed">
          <p>
            {/* Replace this block with your real story. Keep the voice —
                specific, a little blunt, no résumé language. */}
            I'm a 3rd-semester CSE student at NIST University, Berhampur —
            which mostly means I spend my nights arguing with pandas
            dataframes that refuse to merge correctly. I started with plain
            Python scripts, moved into notebooks, and now can't write an
            analysis without a markdown header and a Key Takeaways cell at
            the end.
          </p>
          <p>
            What pulled me toward data specifically: I like being wrong in a
            way I can prove. Code either runs or it doesn't. A takeaway
            either matches the printed output or it's a contradiction
            waiting to be caught — and I've caught enough of my own to stop
            trusting my memory over the actual numbers.
          </p>
          <p>
            Outside of notebooks, I'm rebuilding my own tooling habits from
            scratch: proper git workflows, separating clean deliverables from
            mistake logs, and learning to read a dataset's shape before I
            touch a single groupby.
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.2} className="mt-16 grid md:grid-cols-2 gap-8">
        <div className="p-6 border border-graphite/40 bg-surface">
          <h2 className="font-display text-xl text-copper-bright mb-2">
            Currently
          </h2>
          <p className="text-bone-dim text-sm">
            3rd semester, B.Tech CSE, NIST University, Berhampur, Odisha.
            Aiming for a data analyst internship by 4th semester.
          </p>
        </div>
        <div className="p-6 border border-graphite/40 bg-surface">
          <h2 className="font-display text-xl text-copper-bright mb-2">
            Off the clock
          </h2>
          <p className="text-bone-dim text-sm">
            {/* Add real personality here — hobbies, interests, whatever
                you actually want a recruiter or visitor to know. */}
            Add something real here — this section is deliberately left for
            you to fill with actual personality, not filler.
          </p>
        </div>
      </Reveal>
    </div>
  );
}
