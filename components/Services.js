const services = [
  {
    title: "Custom Software Development",
    desc: "Web and mobile applications built around how your team actually works, not a generic template.",
  },
  {
    title: "Cloud & DevOps",
    desc: "Infrastructure, CI/CD, and monitoring set up so deployments are routine, not risky.",
  },
  {
    title: "AI & Automation",
    desc: "Practical machine learning and automation that removes repetitive work from real workflows.",
  },
  {
    title: "IT Consulting",
    desc: "Architecture reviews and technology roadmaps for teams scaling past their current stack.",
  },
  {
    title: "Cybersecurity",
    desc: "Audits, hardening, and monitoring to close gaps before they become incidents.",
  },
  {
    title: "Product Design",
    desc: "Interfaces designed for the people using them, backed by research and iteration.",
  },
];

export default function Services() {
  return (
    <section id="services" className="border-t border-line bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-xl">
          <p className="node-divider mb-4 max-w-fit font-mono text-xs uppercase tracking-widest text-slate">
            <span className="node-dot" />
            Services
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">
            One team, the full system.
          </h2>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.title} className="bg-white p-8 transition-colors hover:bg-paper">
              <h3 className="font-display text-lg font-semibold text-ink">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
