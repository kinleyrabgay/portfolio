import { cn } from "@/lib/utils";

import { Container } from "./container";

const tones = {
  paper: "bg-background",
  tinted: "bg-band",
} as const;

/**
 * Full-bleed background band with the site container inside. Alternating
 * paper and tinted bands separate sections without drawing rules between
 * them (after metic. / Aino).
 */
export function Band({
  tone = "paper",
  bleed = false,
  className,
  children,
}: {
  tone?: keyof typeof tones;
  /** Skip the inner container, for edge-to-edge content like marquees. */
  bleed?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn(tones[tone], className)}>
      {bleed ? children : <Container>{children}</Container>}
    </div>
  );
}
