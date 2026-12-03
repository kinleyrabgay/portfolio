import { Container } from "@/components/layout/container";
import { CopyEmail } from "@/components/copy-email";
import { Magnetic } from "@/components/motion/magnetic";
import { RevealWords } from "@/components/motion/reveal-words";
import { Eyebrow } from "@/components/ui/eyebrow";
import type { Settings } from "@/content/api";

/** The closing peak (after Nike After Dark): ink, huge line, magnetic CTA. */
export function ContactSection({ settings, index }: { settings: Settings; index: string }) {
  return (
    <section id="contact" data-bp="Contact" className="ink scroll-mt-0 overflow-hidden bg-[radial-gradient(90%_60%_at_50%_120%,var(--phase-glow),transparent_70%)] py-24 sm:py-32">
      <Container>
        <Eyebrow index={index}>Contact</Eyebrow>

        <h2 className="scale-in text-mega mt-14 origin-bottom-left font-semibold text-foreground">
          <RevealWords text="Let's talk" />
          <span className="text-signal">.</span>
        </h2>

        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="space-y-6">
            <p className="max-w-xl text-lead text-muted-foreground text-pretty">{settings.availability}</p>
            <CopyEmail email={settings.email} />
          </div>
          <Magnetic strength={0.4}>
            <a
              href={settings.schedulingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex size-44 flex-col items-center justify-center gap-2 rounded-full bg-signal text-center text-white transition-transform duration-500 hover:scale-105 sm:size-52"
            >
              <span className="text-heading font-semibold">Book a call</span>
              <span className="font-mono text-label uppercase opacity-80">20 minutes</span>
            </a>
          </Magnetic>
        </div>
      </Container>
    </section>
  );
}
