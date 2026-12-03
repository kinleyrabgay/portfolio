/** Primary navigation, shared by the menu overlay and the footer. */
export const navItems = [
  { label: "Home", href: "/", note: "Start here" },
  { label: "Work", href: "/projects", note: "Case studies" },
  { label: "Sites", href: "/sites", note: "Websites for sale" },
  { label: "Experience", href: "/experience", note: "The road so far" },
  { label: "Stack", href: "/stack", note: "Tools of the trade" },
  { label: "Writing", href: "/blog", note: "Notes from the build" },
  { label: "Contact", href: "#contact", note: "Start a project" },
] as const;

/** Nav without Sites while no site for sale has a live demo. */
export function visibleNav(hasSites: boolean) {
  return navItems.filter((item) => hasSites || item.href !== "/sites");
}
