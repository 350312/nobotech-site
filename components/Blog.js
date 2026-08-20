const posts = [
  {
    tag: "Engineering",
    title: "Why we default new services to boring infrastructure",
    excerpt: "Fewer moving parts means fewer 2am pages. Here's how we decide when 'boring' is the right call.",
  },
  {
    tag: "AI",
    title: "Where automation actually pays off in a small team",
    excerpt: "Not every workflow needs a model. A framework for spotting the ones that do.",
  },
  {
    tag: "Product",
    title: "Shipping the first version of a client dashboard",
    excerpt: "What we cut, what we kept, and why the first release looked smaller than the brief.",
  },
];

export default function Blog() {
  return (
    <section id="blog" className="border-t border-line bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="node-divider mb-4 max-w-fit font-mono text-xs uppercase tracking-widest text-slate">
              <span className="node-dot" />
              From the blog
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">
              Notes from the build.
            </h2>
          </div>
          <a href="#" className="text-sm font-semibold text-ink underline decoration-brand-blue decoration-2 underline-offset-4">
            View all posts
          </a>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {posts.map((post) => (
            <article key={post.title} className="group cursor-pointer">
              <div className="mb-4 h-40 rounded-2xl bg-brand-gradient opacity-90 transition-opacity group-hover:opacity-100" />
              <span className="font-mono text-xs uppercase tracking-widest text-brand-purple">
                {post.tag}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                {post.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate">
                {post.excerpt}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
