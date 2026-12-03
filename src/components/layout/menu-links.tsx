"use client";

import Link from "next/link";
import { motion } from "motion/react";

import { visibleNav } from "@/lib/nav";
import { cn } from "@/lib/utils";

/** The overlay's content: numbered giant links plus a contact footer. */
export function MenuLinks({
  pathname,
  email,
  hasSites,
  onNavigate,
}: {
  pathname: string;
  email: string;
  hasSites: boolean;
  onNavigate: () => void;
}) {
  return (
    <nav aria-label="Site" className="mx-auto flex min-h-full max-w-6xl flex-col justify-between px-5 pt-28 pb-10 sm:px-8">
      <ul>
        {visibleNav(hasSites).map((item, i) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <motion.li
              key={item.href}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: [0.2, 0.7, 0.1, 1] }}
              className="border-b border-hairline"
            >
              <Link
                href={item.href}
                onClick={onNavigate}
                className="group flex items-baseline justify-between gap-6 py-3 sm:py-4"
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-mono text-label text-muted-foreground">0{i + 1}</span>
                  <span
                    className={cn(
                      "text-display font-semibold transition-all duration-500 group-hover:translate-x-2 group-hover:text-signal",
                      active ? "text-signal" : "text-foreground",
                    )}
                  >
                    {item.label}
                  </span>
                </span>
                <span className="hidden font-serif text-title text-muted-foreground italic sm:inline">
                  {item.note}
                </span>
              </Link>
            </motion.li>
          );
        })}
      </ul>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 font-mono text-label text-muted-foreground uppercase">
        <a href={`mailto:${email}`} className="text-foreground hover:text-signal">
          {email}
        </a>
        <span>Press B for Blueprint mode</span>
      </div>
    </nav>
  );
}
