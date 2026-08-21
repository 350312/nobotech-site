"use client";

/**
 * Team.js — "Development Department" section
 *
 * Uses the existing Nobotech design tokens (tailwind.config.js):
 *   - brand.blue / brand.purple gradient
 *   - ink / paper / slate / line
 *   - font-display (Space Grotesk), font-body (Inter), font-mono (IBM Plex Mono)
 *
 * Ties into the site's node-and-line signature motif (see NodeNetwork.js /
 * .node-divider in globals.css): each member is rendered as a "node" — a
 * ringed avatar — and the row of nodes is strung together with a connecting
 * line, echoing the same device used for section labels elsewhere on the
 * page. It's a literal team of nodes, which is the point.
 *
 * Tapping a member now opens their portfolio link (new tab). Fill in the
 * `portfolio` field for each person below. If someone doesn't have one yet,
 * leave it as null and their node renders as plain text (not clickable)
 * instead of linking nowhere.
 *
 * REPLACE the placeholder data in `team` below with real names, roles,
 * specialties and photo URLs before shipping. Photos are optional — leave
 * `photo: null` and the initials avatar (gradient ring + monogram) is used
 * instead, styled consistently with the rest of the brand.
 */

const team = [
  {
    name: "Mehrab Hossain",
    role: "Full-Stack Developer",
    specialty: "Frontend / Backend",
    photo: "/mehrab-hossain.jpg",
    portfolio: "https://devmehrab.com/",
  },
  {
    name: "Sourav Ahmed",
    role: "AI/AUTOMATION",
    specialty: "NODE.JS/DJANGO/GENERATIVE AI",
    photo: "/s.png.png",
    portfolio: "https://portfolio-psi-dun-18.vercel.app/",
  },
  {
    name: "Fahim Bin Zaman",
    role: "Full-stack Developer",
    specialty: "APIs / Data/frontend/backend",
    photo: "fahim.jpg",
    portfolio: "https://fahim-s-portfolio-inky.vercel.app/",
  },
  {
    name: "Fuad Jaman",
    role: "Content Lead/SEO OPTIMIZER",
    specialty: "Management/SEO",
    photo: "fuad.png",
    portfolio: "https://fuad-portfolio-fj260817.web.app/#contact",
  },
  {
    name: "Mohammad Taiyab Rahman",
    role: "Penetration Tester/content and CRM",
    specialty: "Management/Testing",
    photo: "taiyab.jpeg",
    portfolio: "https://example.com/taiyab",
  },
  {
    name: " Shah Riyad ",
    role: "Marketing Lead",
    specialty: "Market Analysis and lead special",
    photo:  "riyad.jpg",
    portfolio: null,
  },
];

function initials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function MemberNode({ member }) {
  const content = (
    <div className="group relative flex flex-col items-center text-center">
      {/* the node */}
      <div className="relative mb-5 h-24 w-24">
        <div className="absolute inset-0 rounded-full bg-brand-gradient p-[2px] transition-transform duration-300 group-hover:scale-105">
          <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-paper">
            {member.photo ? (
              <img
                src={member.photo}
                alt={member.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="font-display text-xl font-medium text-ink">
                {initials(member.name)}
              </span>
            )}
          </div>
        </div>
        {/* small connector stub pointing up to the header line, desktop only */}
        <span className="absolute left-1/2 top-[-22px] hidden h-[22px] w-px -translate-x-1/2 bg-line md:block" />
      </div>

      <h3 className="font-display text-base font-medium text-ink transition-colors group-hover:text-brand-blue">
        {member.name}
      </h3>
      <p className="mt-1 text-sm text-slate">{member.role}</p>
      <span className="mt-2 font-mono text-[11px] uppercase tracking-wider text-brand-blue">
        {member.specialty}
      </span>
    </div>
  );

  if (!member.portfolio) {
    return content;
  }

  return (
    <a
      href={member.portfolio}
      target="_blank"
      rel="noopener noreferrer"
      className="cursor-pointer"
    >
      {content}
    </a>
  );
}

export default function Team() {
  return (
    <section id="team" className="relative bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* eyebrow / node-divider, matching the rest of the site's section labels */}
        <div className="node-divider mb-4 flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-blue" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-slate">
            The People Behind It
          </span>
        </div>

        <h2 className="max-w-xl font-display text-3xl font-medium text-ink md:text-4xl">
          Development Department
        </h2>
        <p className="mt-4 max-w-xl text-slate">
          A small, senior team that designs, builds and operates every
          product we ship — no handoffs, no black boxes, just the people
          who wrote the code.
        </p>

        {/* the connecting line strung across the row of nodes, desktop only */}
        <div className="relative mt-20 hidden md:block">
          <div className="absolute left-0 right-0 top-0 h-px bg-line" />
        </div>

        <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-14 sm:grid-cols-3 md:mt-0 md:grid-cols-6 md:gap-x-4">
          {team.map((member) => (
            <MemberNode key={member.name} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}
