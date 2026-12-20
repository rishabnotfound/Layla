import type { Metadata } from "next";
import GlassNav from "@/components/ui/GlassNav";

const SITE_URL = "https://layla.wtf";
const PATH = "/rishab-gautam";
const DESC =
  "Rishab Gautam (rishabnotfound) is the founder and developer of Layla, a privacy-first web push service. Co-founder & DevOps Engineer at Nept Cloud. Delhi, India.";

export const metadata: Metadata = {
  title: { absolute: "Rishab Gautam — Founder & Developer of Layla" },
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: {
    title: "Rishab Gautam — Founder & Developer of Layla",
    description: DESC,
    url: `${SITE_URL}${PATH}`,
    type: "profile",
    images: ["/banner.png"],
  },
};

const LINKS: [string, string, string][] = [
  ["Website", "rishab.cv", "https://rishab.cv"],
  ["LinkedIn", "in/rishabnotfound", "https://www.linkedin.com/in/rishabnotfound/"],
  ["GitHub", "rishabnotfound", "https://github.com/rishabnotfound"],
  ["X", "@rishabnotfound", "https://x.com/rishabnotfound"],
  ["YouTube", "@rishabnotfound", "https://youtube.com/@rishabnotfound"],
  ["Instagram", "@rishabnotfound", "https://instagram.com/rishabnotfound"],
  ["Nept Cloud", "nept.cloud/rishab-gautam", "https://nept.cloud/rishab-gautam"],
  ["Email", "contact@rishab.cv", "mailto:contact@rishab.cv"],
];

const ROLES = [
  {
    org: "Layla",
    href: "/",
    title: "Founder & Developer",
    when: "Jul 2026 — present",
    detail:
      "Designed, built and runs Layla end to end: the Next.js app, MongoDB, the web push delivery queue, and the Docker + Caddy deployment. About 160k subscribers across 50–60 sites.",
  },
  {
    org: "Nept Cloud",
    href: "https://nept.cloud",
    title: "Co-founder & DevOps Engineer",
    when: "May 2023 — present",
    detail:
      "Owns the product surface and infrastructure: the Next.js dashboard, Node and Go services, Postgres via Prisma, and the Docker + Nomad deployment setup.",
  },
];

const EDUCATION: [string, string, string][] = [
  ["Indian Institute of Technology, Madras", "BS in Data Science and Applications", "Present"],
  ["Manipal University Jaipur", "Bachelor of Computer Applications", "2026 — 2029"],
  ["Apeejay School, Panchsheel Park", "Class XII, CBSE", "2025"],
];

const STACK = [
  "TypeScript", "JavaScript", "Go", "Python", "C", "Lua", "PHP",
  "React", "Next.js", "Vue.js", "Node.js", "Prisma", "PostgreSQL", "MongoDB",
  "Docker", "Linux", "FFmpeg", "HLS", "WebGL",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}${PATH}`,
      url: `${SITE_URL}${PATH}`,
      mainEntity: { "@id": `${SITE_URL}/#rishab` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#rishab`,
      name: "Rishab Gautam",
      givenName: "Rishab",
      familyName: "Gautam",
      alternateName: ["rishabnotfound"],
      url: "https://www.rishab.cv/",
      jobTitle: "Founder & Developer",
      birthDate: "2007-01-22",
      worksFor: [
        { "@type": "Organization", name: "Layla", url: SITE_URL },
        { "@type": "Organization", name: "Nept Cloud", url: "https://nept.cloud" },
      ],
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "Indian Institute of Technology, Madras" },
        { "@type": "CollegeOrUniversity", name: "Manipal University Jaipur" },
      ],
      knowsLanguage: ["English", "Hindi"],
      address: { "@type": "PostalAddress", addressLocality: "Delhi", addressCountry: "IN" },
      sameAs: LINKS.filter(([, , h]) => h.startsWith("https")).map(([, , h]) => h),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Rishab Gautam", item: `${SITE_URL}${PATH}` },
      ],
    },
  ],
};

function Label({ children }: { children: React.ReactNode }) {
  return <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">{children}</h2>;
}

export default function FounderPage() {
  return (
    <main className="min-h-screen text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <GlassNav />

      <article className="mx-auto max-w-3xl px-5 pb-16 pt-28 sm:pt-32">
        <header className="flex items-center gap-5">
          <div className="glass-accent flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-xl font-semibold sm:h-20 sm:w-20 sm:text-2xl">
            RG
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#b48cff]">Founder & developer of Layla</p>
            <h1 className="mt-1 text-4xl font-semibold tracking-tight sm:text-5xl">Rishab Gautam</h1>
            <p className="mt-1 text-sm text-white/60">
              rishabnotfound · Delhi, India · Born <time dateTime="2007-01-22">22 January 2007</time>
            </p>
          </div>
        </header>

        <section className="mt-10 space-y-4 text-[15px] leading-relaxed text-white/80">
          <p>
            I build Layla on my own: the product, the infrastructure and this page. It exists because
            every other web push service wanted an email, a login flow, a pricing tier and a tracker on your
            site. Layla asks for none of that. Your whole account is a 16-digit code.
          </p>
          <p>
            I&apos;m also co-founder and DevOps engineer at{" "}
            <a href="https://nept.cloud" className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
              Nept Cloud
            </a>
            . Alongside that I&apos;m studying data science at IIT Madras and computer applications at Manipal University Jaipur.
          </p>
        </section>

        <section className="mt-12">
          <Label>Work</Label>
          <ul className="mt-4 space-y-3">
            {ROLES.map((r) => (
              <li key={r.org} className="glass rounded-2xl p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <div className="text-[15px] font-semibold">
                    {r.title} ·{" "}
                    <a href={r.href} className="text-[#b48cff] hover:text-white">
                      {r.org}
                    </a>
                  </div>
                  <span className="text-[12px] tabular-nums text-white/50">{r.when}</span>
                </div>
                <p className="mt-2 text-[13.5px] leading-relaxed text-white/65">{r.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <Label>Stack</Label>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {STACK.map((s) => (
              <li key={s} className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[12.5px] text-white/75">
                {s}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <Label>Education</Label>
          <ul className="mt-4 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {EDUCATION.map(([school, course, when]) => (
              <li key={school} className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <div>
                  <div className="text-[14px] font-medium">{school}</div>
                  <div className="text-[13.5px] text-white/60">{course}</div>
                </div>
                <span className="shrink-0 text-[12px] tabular-nums text-white/50">{when}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <Label>Elsewhere</Label>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {LINKS.map(([name, handle, href]) => (
              <li key={name}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="glass flex items-center justify-between gap-3 rounded-xl px-4 py-3 transition hover:border-white/25"
                >
                  <span className="text-[13px] text-white/55">{name}</span>
                  <span className="truncate text-[13.5px] text-white">{handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}
