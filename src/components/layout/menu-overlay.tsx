"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";

import { MenuLinks } from "./menu-links";

/**
 * Full-screen menu (after A24's stacked index): giant links that stagger in.
 * Locks page scroll while open; Escape or any link closes it.
 */
const noop = () => () => {};

export function MenuOverlay({ email, hasSites }: { email: string; hasSites: boolean }) {
  const lenis = useLenis();
  const pathname = usePathname();
  // Open "for" a page: navigating anywhere (links, Back) closes it by itself.
  const [openOn, setOpenOn] = React.useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (next: boolean | ((v: boolean) => boolean)) =>
    setOpenOn((typeof next === "function" ? next(open) : next) ? pathname : null);
  const mounted = React.useSyncExternalStore(noop, () => true, () => false);

  React.useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
    // Never leave the page locked if the menu unmounts while open.
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
    };
  }, [open, lenis]);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="site-menu"
        className="relative inline-flex h-10 items-center gap-2.5 rounded-full bg-ink px-4 text-caption font-medium text-background"
      >
        <span className="flex w-3.5 flex-col gap-[3px]" aria-hidden>
          <span className={`h-px bg-current transition-transform duration-300 ${open ? "translate-y-[2px] rotate-45" : ""}`} />
          <span className={`h-px bg-current transition-transform duration-300 ${open ? "-translate-y-[2px] -rotate-45" : ""}`} />
        </span>
        {open ? "Close" : "Menu"}
      </button>

      {mounted
        ? createPortal(
            <AnimatePresence>
              {open ? (
          <motion.div
            id="site-menu"
            data-lenis-prevent
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
            className="ink fixed inset-0 z-[45] overflow-y-auto"
          >
            <MenuLinks pathname={pathname} email={email} hasSites={hasSites} onNavigate={() => setOpen(false)} />
          </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </>
  );
}
