/**
 * Blueprint mode state lives on <html data-blueprint>. Components subscribe
 * through useSyncExternalStore; the choice is remembered per visitor.
 */
const EVENT = "blueprint-change";
const KEY = "blueprint";

export function isBlueprint(): boolean {
  return document.documentElement.hasAttribute("data-blueprint");
}

export function setBlueprint(on: boolean) {
  document.documentElement.toggleAttribute("data-blueprint", on);
  try {
    localStorage.setItem(KEY, on ? "1" : "0");
  } catch {
    // Storage blocked (private mode); the toggle still works for this visit.
  }
  window.dispatchEvent(new Event(EVENT));
}

export function toggleBlueprint() {
  setBlueprint(!isBlueprint());
}

export function restoreBlueprint() {
  try {
    if (localStorage.getItem(KEY) === "1") setBlueprint(true);
  } catch {
    // Ignore unavailable storage.
  }
}

export function subscribeBlueprint(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
}
