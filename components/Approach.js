const steps = [
  {
    n: "01",
    title: "Discover",
    desc: "We map your current systems, constraints, and the outcome that actually matters.",
  },
  {
    n: "02",
    title: "Design",
    desc: "Architecture and interface decisions get made on paper before a line of code ships.",
  },
  {
    n: "03",
    title: "Build",
    desc: "Short cycles, visible progress, and code reviewed against the plan — not just the ticket.",
  },
  {
    n: "04",
    title: "Run",
    desc: "We stay on after launch: monitoring, fixes, and support built into the engagement.",
  },
];

export default function Approach() {
  return (
    <section id="approach" className="bg-ink py-20 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <p className="node-divider mb-4 max-w-fit font-mono text-xs uppercase tracking-widest text-white/50">
          <span className="node-dot" />
          How we work
        </p>
        <h2 className="max-w-lg font-display text-3xl font-semibold tracking-tight">
          A build process that survives contact with production.
        </h2>

        <div className="mt-14 grid gap-10 md:grid-cols-4">
          {steps.map((step, i) => (
            <div key={step.n} className="relative">
              <span className="font-mono text-sm text-white/40">{step.n}</span>
              <h3 className="mt-3 font-display text-xl font-semibold">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                {step.desc}
              </p>
              {i < steps.length - 1 && (
                <span className="absolute right-[-1.25rem] top-2 hidden h-px w-8 bg-white/20 md:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
