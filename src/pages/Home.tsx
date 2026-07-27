import { useRef, useEffect, Suspense, lazy } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";

// Three.js is the heaviest dependency in the bundle — only Home needs it,
// so it's lazy-loaded rather than pulled into every route.
const CrystalScene = lazy(() => import("../components/CrystalScene"));

export default function Home() {
  const scrollProgress = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.body.scrollHeight - window.innerHeight;
      scrollProgress.current = max > 0 ? window.scrollY / max : 0;
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[90vh] grid md:grid-cols-[1.1fr_0.9fr] items-center px-6 md:px-12 gap-8">
        <div className="relative z-10 order-2 md:order-1">
          <p className="font-mono text-copper text-xs uppercase tracking-[0.2em] mb-5">
            Data analyst in training · Builder
          </p>
          <h1 className="font-display text-[13vw] md:text-[5.5vw] leading-[0.95] text-bone">
            Babu
            <br />
            <span className="text-copper-bright">Gouda</span>
          </h1>
          <p className="mt-6 max-w-md text-bone-dim text-lg">
            B.Tech CSE student turning messy datasets into decisions —
            cleaning, analyzing, and visualizing data with pandas, NumPy, and
            a low tolerance for unverified takeaways.
          </p>
          <div className="mt-8 flex gap-4">
            <Link
              to="/projects"
              className="px-6 py-3 bg-copper text-ink font-mono text-xs uppercase tracking-[0.15em] hover:bg-copper-bright transition-colors"
            >
              View Projects
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 border border-graphite text-bone font-mono text-xs uppercase tracking-[0.15em] hover:border-copper transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        <div className="relative order-1 md:order-2 h-[50vh] md:h-[70vh]">
          <Suspense fallback={<div className="w-full h-full" />}>
            <CrystalScene scrollProgress={scrollProgress} />
          </Suspense>
        </div>
      </section>

      {/* Quick proof strip */}
      <section className="px-6 md:px-12 py-16 border-t border-graphite/40">
        <Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 font-mono text-xs uppercase tracking-[0.15em] text-bone-dim">
            <div>
              <p className="text-3xl font-display text-copper-bright mb-1">3+</p>
              Self-directed data projects
            </div>
            <div>
              <p className="text-3xl font-display text-copper-bright mb-1">2</p>
              Custom notebook pipelines shipped
            </div>
            <div>
              <p className="text-3xl font-display text-copper-bright mb-1">4th</p>
              Semester target for internship
            </div>
            <div>
              <p className="text-3xl font-display text-copper-bright mb-1">Odisha</p>
              NIST University, Berhampur
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
