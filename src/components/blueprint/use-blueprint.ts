"use client";

import { useSyncExternalStore } from "react";

import { isBlueprint, subscribeBlueprint } from "@/lib/blueprint";

/** Live Blueprint mode flag; always false during server render. */
export function useBlueprint() {
  return useSyncExternalStore(subscribeBlueprint, isBlueprint, () => false);
}
