import { createClient } from "next-sanity";

import { apiVersion, dataset, projectId } from "@/sanity/env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Production reads the CDN (fast, revalidated by tag). Development reads
  // the live API so an edit in the Studio shows up on the next refresh.
  useCdn: process.env.NODE_ENV === "production",
  perspective: "published",
});
