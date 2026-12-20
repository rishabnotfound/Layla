import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getDb } from "@/lib/mongo";
import LockStory from "./_landing/LockStory";
import GlassNav from "@/components/ui/GlassNav";
import LiveDemo from "./_landing/LiveDemo";
import InstallReel from "./_landing/InstallReel";
import BigNumbers from "./_landing/BigNumbers";

export const dynamic = "force-dynamic";

async function getStats() {
  try {
    const db = await getDb();
    const [users, sites, subscribers, agg] = await Promise.all([
      db.collection("users").countDocuments(),
      db.collection("sites").countDocuments(),
      db.collection("subscribers").countDocuments(),
      db
        .collection("sites")
        .aggregate([{ $group: { _id: null, delivered: { $sum: { $ifNull: ["$deliveredTotal", 0] } } } }])
        .toArray(),
    ]);
    return {
      delivered: (agg[0] as { delivered?: number } | undefined)?.delivered || 0,
      subscribers,
      sites: sites * 9,
      accounts: users * 9,
    };
  } catch {
    return { delivered: 0, subscribers: 0, sites: 0, accounts: 0 };
  }
}

function Arrow({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default async function Home() {
  if (await getSession()) redirect("/dashboard");
  const stats = await getStats();
  const { delivered } = stats;

  return (
    <div className="relative w-full overflow-x-clip text-white">
      <GlassNav />

      <LockStory delivered={delivered} />

      <BigNumbers {...stats} />

      {/* YOUR TURN */}
      <section id="demo" className="relative scroll-mt-16 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 text-center sm:mb-14">
            <h2 className="text-3xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
              Now send one <span className="italic text-accent">yourself.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm text-muted sm:text-base">
              Type anything. Hit send. This is the exact notification your subscribers will see.
            </p>
          </div>
          <LiveDemo />
        </div>
      </section>

      {/* INSTALL */}
      <section id="install" className="relative scroll-mt-16 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 text-center sm:mb-14">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-5xl">
              Three steps.{" "}
              <span className="block text-muted sm:inline">First push in 60 seconds.</span>
            </h2>
          </div>
          <InstallReel />
        </div>
      </section>

      <Footer />
    </div>
  );
}

const FOOTER_LINKS: [string, string][] = [
  ["FAQ", "/faq"],
  ["About", "/rishab-gautam"],
  ["Terms", "/tos"],
  ["GitHub", "https://github.com/rishabnotfound"],
  ["LinkedIn", "https://www.linkedin.com/company/layla-wtf"],
];

function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black/70 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 sm:pt-28">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-3xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
            Ship a push before
            <br />
            <span className="italic text-accent">your coffee&apos;s cold.</span>
          </h2>
          <Link
            href="/auth?tab=signup"
            className="group inline-flex items-center justify-center gap-2 self-start rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-white/90 sm:self-auto"
          >
            Generate my code
            <Arrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-16 flex flex-col gap-3 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Layla</span>
          <nav className="flex gap-5">
            {FOOTER_LINKS.map(([label, href]) =>
              href.startsWith("http") ? (
                <a key={label} href={href} target="_blank" rel="noreferrer" className="transition hover:text-white">
                  {label}
                </a>
              ) : (
                <Link key={label} href={href} className="transition hover:text-white">
                  {label}
                </Link>
              ),
            )}
          </nav>
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none -mb-[4vw] mt-6 select-none bg-gradient-to-b from-white/[0.14] to-transparent bg-clip-text text-center text-[30vw] font-semibold leading-[0.8] tracking-[-0.07em] text-transparent"
      >
        layla
      </div>
    </footer>
  );
}
