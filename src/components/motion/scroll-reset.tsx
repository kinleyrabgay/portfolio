"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";

/**
 * Lenis keeps its own scroll target, so on client navigation it would
 * pull a new page back to the old position. Jump to the top on every
 * route change, except Back/Forward (the browser restores those) and
 * links to an anchor.
 */
export function ScrollReset() {
  const lenis = useLenis();
  const pathname = usePathname();
  const fromHistory = React.useRef(false);

  React.useEffect(() => {
    const onPop = () => (fromHistory.current = true);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  React.useEffect(() => {
    if (fromHistory.current) {
      fromHistory.current = false;
      return;
    }
    if (window.location.hash) return;
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [pathname, lenis]);

  return null;
}
