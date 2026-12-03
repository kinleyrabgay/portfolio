import {
  siAngular, siCplusplus, siCss, siDjango, siDocker, siFigma, siFlutter, siGit, siGo, siGraphql,
  siHtml5, siJavascript, siNextdotjs, siNodedotjs, siOpenjdk, siPostgresql, siPrisma, siPython,
  siReact, siTailwindcss, siTrpc, siTypescript, siVuedotjs,
  type SimpleIcon,
} from "simple-icons";

export type Skill = { name: string; icon: SimpleIcon };

/** Tools I work with, shown as a logo grid. Server-only (icons are SVG data). */
export const skills: Skill[] = [
  { name: "TypeScript", icon: siTypescript },
  { name: "JavaScript", icon: siJavascript },
  { name: "React", icon: siReact },
  { name: "Next.js", icon: siNextdotjs },
  { name: "React Native", icon: siReact },
  { name: "Flutter", icon: siFlutter },
  { name: "Vue", icon: siVuedotjs },
  { name: "Angular", icon: siAngular },
  { name: "HTML5", icon: siHtml5 },
  { name: "CSS", icon: siCss },
  { name: "Tailwind", icon: siTailwindcss },
  { name: "Node.js", icon: siNodedotjs },
  { name: "Go", icon: siGo },
  { name: "Python", icon: siPython },
  { name: "Django", icon: siDjango },
  { name: "GraphQL", icon: siGraphql },
  { name: "PostgreSQL", icon: siPostgresql },
  { name: "Prisma", icon: siPrisma },
  { name: "tRPC", icon: siTrpc },
  { name: "Docker", icon: siDocker },
  { name: "Git", icon: siGit },
  { name: "Figma", icon: siFigma },
  { name: "Java", icon: siOpenjdk },
  { name: "C++", icon: siCplusplus },
];
