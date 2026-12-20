import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import GlassNav from "@/components/ui/GlassNav";
import CopyCodeButton from "./CopyCodeButton";
import SendTrayProvider from "./SendTrayProvider";
import SendTray from "./SendTray";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/auth?tab=signin");

  return (
    <SendTrayProvider>
      <div className="flex min-h-screen flex-col text-white">
        <GlassNav
          wide
          home="/dashboard"
          actions={
            <>
              <SendTray />
              <CopyCodeButton />
              <form action="/api/auth/logout" method="post">
                <button
                  aria-label="Sign out"
                  className="group inline-flex h-9 items-center gap-1.5 rounded-full border border-red-500/25 bg-red-500/10 px-3 text-[13px] font-medium text-red-300 transition hover:border-red-400/50 hover:bg-red-500/20 hover:text-red-200"
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  >
                    <path d="M11 4H5a1 1 0 00-1 1v10a1 1 0 001 1h6" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M13 7l3 3-3 3M8 10h8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="hidden sm:inline">Sign out</span>
                </button>
              </form>
            </>
          }
        />
        <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 pb-6 pt-24 sm:px-6 sm:pb-10 sm:pt-28">
          {children}
        </main>
      </div>
    </SendTrayProvider>
  );
}
