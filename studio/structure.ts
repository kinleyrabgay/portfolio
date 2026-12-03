import type { StructureResolver } from "sanity/structure";

/**
 * Settings is a singleton, so it gets a fixed document rather than a list.
 * Everything else is a plain document list.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Site Settings")
        .id("settings")
        .child(S.document().schemaType("settings").documentId("settings")),
      S.documentTypeListItem("sectionCopy").title("Section Copy"),
      S.divider(),
      S.documentTypeListItem("project").title("Projects"),
      S.documentTypeListItem("siteForSale").title("Sites for Sale"),
      S.documentTypeListItem("post").title("Blog Posts"),
      S.documentTypeListItem("job").title("Experience"),
      S.documentTypeListItem("discipline").title("Services"),
      S.documentTypeListItem("skill").title("Tools"),
      S.documentTypeListItem("stackGroup").title("Stack Groups"),
      S.documentTypeListItem("credential").title("Certifications"),
      S.documentTypeListItem("education").title("Education"),
    ]);
