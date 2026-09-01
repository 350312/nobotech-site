
// Replace the placeholder data below with your real projects.
// - title: project name
// - tag: category (e.g. "Web App", "AI", "E-commerce")
// - excerpt: 1-2 line description of what it does / who it's for
// - href: link to the live site, case study, or GitHub repo
// - image: optional thumbnail path (put files in /public), falls back to
//   the gradient block if omitted
const projects = [
  {
    tag: "Web App",
    title: "Client Dashboard",
    excerpt: "A real-time operations dashboard built for a logistics client to track shipments end to end.",
    href: "https://bupfst.online/",
    image: "bup.png",
  },
  {
    tag: "AI",
    title: "Support Automation Bot",
    excerpt: "An AI-assisted ticket triage system that cut first-response time by more than half.",
    href: "https://doc-doc-app.vercel.app/",
    image: "second.png",
  },
  {
    tag: "E-commerce",
    title: "Storefront Rebuild",
    excerpt: "A full storefront migration to a headless stack, with checkout conversion up 18%.",
    href: "http://atenier.com/",
    image: "third.png",
  },
];
 
export default function Work() {
  return (
    <section id="work" className="border-t border-line bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="node-divider mb-4 max-w-fit font-mono text-xs uppercase tracking-widest text-slate">
              <span className="node-dot" />
              Our work
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">
              Projects we've shipped.
            </h2>
          </div>
          {/* Optional: link to a full portfolio page if you build one later */}
          {/* <a href="#" className="text-sm font-semibold text-ink underline decoration-brand-blue decoration-2 underline-offset-4">
            View all projects
          </a> */}
        </div>
 
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block cursor-pointer"
            >
              <div
                className="mb-4 h-40 rounded-2xl bg-brand-gradient opacity-90 transition-opacity group-hover:opacity-100"
                style={
                  project.image
                    ? {
                        backgroundImage: `url(${project.image})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }
                    : undefined
                }
              />
              <span className="font-mono text-xs uppercase tracking-widest text-brand-purple">
                {project.tag}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-ink transition-colors group-hover:text-brand-blue">
                {project.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate">
                {project.excerpt}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
