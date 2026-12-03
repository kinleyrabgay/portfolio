import { BackToTop } from "./back-to-top";
import { Eyebrow } from "@/components/ui/eyebrow";

export const footerLink =
  "text-caption text-foreground transition-colors hover:text-signal";

export function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-4">
      <Eyebrow>{title}</Eyebrow>
      <ul className="space-y-2">{children}</ul>
    </div>
  );
}

export function FooterBar({ name }: { name: string }) {
  return (
    <div className="mt-16 flex items-center justify-between gap-6 border-t border-hairline py-4">
      <p className="font-mono text-label text-muted-foreground uppercase">
        © {new Date().getFullYear()} {name}
      </p>
      <BackToTop />
    </div>
  );
}

/** Oversized name, cropped by the bottom edge on purpose (Vucko / MW.S). */
export function FooterWordmark({ name }: { name: string }) {
  return (
    <p
      aria-hidden
      className="pointer-events-none -mb-[0.18em] px-3 text-center text-[clamp(3rem,13vw,14rem)] leading-[0.8] font-semibold tracking-[-0.065em] whitespace-nowrap text-foreground/[0.07] select-none"
    >
      {name}
      <span className="text-signal/60">.</span>
    </p>
  );
}
