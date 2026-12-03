import { Container } from "@/components/layout/container";
import { Magnetic } from "@/components/motion/magnetic";
import { ContactForm } from "./contact-form";
import { RevealWords } from "@/components/motion/reveal-words";
import { Eyebrow } from "@/components/ui/eyebrow";
import type { Settings } from "@/content/api";
import type { Copy } from "@/content/types";

/** The closing peak (after Nike After Dark): ink, huge line, magnetic CTA. */
export function ContactSection({ settings, copy, index }: { settings: Settings; copy: Copy; index?: string }) {
  const cta = settings.schedulingUrl
    ? { href: settings.schedulingUrl, label: "Book a call", note: "30 minutes", external: true }
    : { href: `mailto:${settings.email}?subject=Project%20enquiry`, label: "Email me", note: "Reply within a day", external: false };

  return (
    <section id="contact" data-bp="Contact" className="ink scroll-mt-0 overflow-hidden bg-[radial-gradient(90%_60%_at_50%_120%,var(--phase-glow),transparent_70%)] py-24 sm:py-32">
      <Container>
        <Eyebrow index={index}>{copy.label ?? "Contact"}</Eyebrow>

        <h2 className="scale-in text-mega mt-14 origin-bottom-left font-semibold text-foreground">
          <RevealWords text={copy.title} />
          <span className="text-signal">.</span>
        </h2>

        <div className="mt-14 grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          <div className="space-y-8">
            <p className="max-w-xl text-lead text-muted-foreground text-pretty">{settings.availability}</p>
            <a
              href={`mailto:${settings.email}`}
              className="inline-block text-display-sm font-semibold text-foreground underline decoration-foreground/25 decoration-2 underline-offset-[10px] transition-colors hover:text-signal hover:decoration-signal"
            >
              {settings.email}
            </a>
          <Magnetic strength={0.4} className="w-fit">
            <a
              href={cta.href}
              target={cta.external ? "_blank" : undefined}
              rel={cta.external ? "noopener noreferrer" : undefined}
              className="flex size-36 flex-col items-center justify-center gap-1.5 rounded-full bg-signal text-center text-white transition-transform duration-500 hover:scale-105 sm:size-40"
            >
              <span className="text-heading font-semibold">{cta.label}</span>
              <span className="font-mono text-label uppercase opacity-80">{cta.note}</span>
            </a>
          </Magnetic>
          </div>
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
