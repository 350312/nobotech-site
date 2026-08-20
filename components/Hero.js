import NodeNetwork from "./NodeNetwork";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-16 md:grid-cols-2 md:pt-24">
        <div>
          <p className="node-divider mb-6 max-w-fit font-mono text-xs uppercase tracking-widest text-slate">
            <span className="node-dot" />
            <span>IT solutions provider</span>
          </p>

          <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink md:text-5xl">
            Software and systems that stay{" "}
            <span className="bg-brand-gradient bg-clip-text text-transparent">
              connected
            </span>{" "}
            under real conditions.
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-slate">
            Nobotech Solution Ltd designs, builds, and runs the software,
            cloud infrastructure, and AI systems that businesses depend on
            every day — from first prototype to production scale.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              Talk to our team
            </a>
            <a
              href="#work"
              className="text-sm font-semibold text-ink underline decoration-brand-blue decoration-2 underline-offset-4"
            >
              See our work
            </a>
          </div>
        </div>

        <div className="relative mx-auto aspect-[4/3] w-full max-w-md">
          <div className="absolute inset-0 rounded-3xl bg-brand-gradient opacity-[0.06]" />
          <NodeNetwork />
        </div>
      </div>
    </section>
  );
}
