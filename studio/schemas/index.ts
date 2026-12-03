import type { SchemaTypeDefinition } from "sanity";

import { credential } from "./credential";
import { education } from "./education";
import { job } from "./job";
import { post } from "./post";
import { project } from "./project";
import { settings } from "./settings";
import { siteForSale } from "./siteForSale";
import { stackGroup } from "./stackGroup";

export const schemaTypes: SchemaTypeDefinition[] = [
  settings,
  project,
  post,
  siteForSale,
  job,
  stackGroup,
  credential,
  education,
];
