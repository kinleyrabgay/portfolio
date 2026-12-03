import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

import { schemaTypes } from "./schemas";
import { structure } from "./structure";

const apiVersion = "2026-09-02";

export default defineConfig({
  name: "portfolio",
  title: "Portfolio",
  projectId: "ji9m2i7g",
  dataset: "production",
  schema: { types: schemaTypes },
  plugins: [
    structureTool({ structure }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
  document: {
    // Site Settings is a singleton - it must not be duplicated or deleted.
    actions: (input, context) =>
      context.schemaType === "settings"
        ? input.filter(({ action }) =>
            ["publish", "discardChanges", "restore"].includes(action ?? ""),
          )
        : input,
  },
});
