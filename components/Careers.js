const openings = [
  { role: "Frontend Engineer (React/Next.js)", type: "Full-time · Remote" },
  { role: "Backend Engineer (Node.js)", type: "Full-time · Hybrid" },
  { role: "IT Support Associate", type: "Full-time · On-site" },
];

export default function Careers() {
  return (
    <section id="careers" className="border-t border-line bg-paper py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="node-divider mb-4 max-w-fit font-mono text-xs uppercase tracking-widest text-slate">
          <span className="node-dot" />
          Careers
        </p>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">
          Build the systems, not just use them.
        </h2>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-slate">
          We're a small team that ships. If a role below isn't listed but you
          think you'd add something we don't have yet, send your CV anyway.
        </p>

        <div className="mt-10 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
          {openings.map((job) => (
            <div
              key={job.role}
              className="flex flex-wrap items-center  justify-between gap-4 px-6 py-5"
            >
              <div>
                <h3 className="font-display text-base font-semibold text-ink">
                  {job.role}
                </h3>
                <p className="text-xs text-slate">{job.type}</p>
              </div> #need to be changed 
              <a
                href="#contact"
                className="text-sm font-semibold text-brand-blue"
              >
                Apply →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
