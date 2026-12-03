import { Mail } from "lucide-react";

import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";
import { cn } from "@/lib/utils";
import type { Social } from "@/content/site";

const icons = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  mail: Mail,
  x: XIcon,
} satisfies Record<Social["icon"], React.ElementType>;

export function SocialLinks({
  socials,
  className,
  iconClassName,
}: {
  socials: Social[];
  className?: string;
  iconClassName?: string;
}) {
  return (
    <ul className={cn("flex items-center gap-4", className)}>
      {socials.map((social) => {
        const Icon = icons[social.icon] ?? Mail;
        const isMail = social.href.startsWith("mailto:");

        return (
          <li key={social.label}>
            <a
              href={social.href}
              target={isMail ? undefined : "_blank"}
              rel={isMail ? undefined : "noopener noreferrer"}
              className="inline-flex text-muted-foreground transition-all hover:-translate-y-0.5 hover:text-foreground"
            >
              <span className="sr-only">{social.label}</span>
              <Icon className={cn("size-5", iconClassName)} aria-hidden />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
