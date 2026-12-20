"use client";
import { useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";

type TabId = "compose" | "overview" | "install" | "settings";

const TABS: { id: TabId; label: string }[] = [
  { id: "compose", label: "Compose" },
  { id: "overview", label: "Overview" },
  { id: "install", label: "Install" },
  { id: "settings", label: "Settings" },
];

export default function SiteTabs({
  compose,
  overview,
  install,
  settings,
}: {
  compose: React.ReactNode;
  overview: React.ReactNode;
  install: React.ReactNode;
  settings: React.ReactNode;
}) {
  const [active, setActive] = useState<TabId>("compose");

  const panels: Record<TabId, React.ReactNode> = {
    compose,
    overview,
    install,
    settings,
  };

  return (
    <div>
      <div className="sticky top-[76px] z-20 flex">
        <LayoutGroup id="site-tabs">
          <div role="tablist" className="glass scrollbar-none flex max-w-full gap-1 overflow-x-auto rounded-full p-1">
            {TABS.map((t) => {
              const isActive = active === t.id;
              return (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(t.id)}
                  className={
                    "relative shrink-0 rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors " +
                    (isActive ? "text-white" : "text-white/55 hover:text-white/85")
                  }
                >
                  {isActive && (
                    <motion.span
                      layoutId="site-tab-pill"
                      className="absolute inset-0 rounded-full bg-white/[0.14] shadow-[inset_1px_1px_0_rgba(255,255,255,0.35),inset_-1px_-1px_0_rgba(255,255,255,0.08)]"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative">{t.label}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </div>

      <div className="pt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          >
            {panels[active]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
