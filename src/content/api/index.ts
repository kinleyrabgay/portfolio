/**
 * Every page reads content through this barrel. Sanity is the source of
 * truth; `content/data/*` are placeholders until a document exists.
 */
export { getSettings, type Settings } from "./settings";
export {
  getCredentials,
  getEducation,
  getJobs,
  getProject,
  getProjects,
  getStackGroups,
} from "./collections";
export { getPost, getPosts } from "./posts";
export { getSite, getSites } from "./sites";
export { getDisciplines, getSections, getSkills, type Sections } from "./editable";
