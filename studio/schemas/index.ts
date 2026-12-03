import type { SchemaTypeDefinition } from "sanity";

import { credential } from "./credential";
import { discipline } from "./discipline";
import { sectionCopy } from "./sectionCopy";
import { skill } from "./skill";
import { education } from "./education";
import { job } from "./job";
import { post } from "./post";
import { project } from "./project";
import { settings } from "./settings";
import { siteForSale } from "./siteForSale";
import { stackGroup } from "./stackGroup";

export const schemaTypes: SchemaTypeDefinition[] = [
  settings,
  sectionCopy,
  project,
  post,
  siteForSale,
  job,
  stackGroup,
  discipline,
  skill,
  credential,
  education,
];
