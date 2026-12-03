import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Period } from "@/components/ui/period";

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col justify-center py-24">
      <Eyebrow>
        <span className="text-signal">(404)</span>
        Page not found
      </Eyebrow>
      <h1 className="mt-8 max-w-3xl text-hero font-semibold text-foreground text-balance">
        <Period>Nothing here</Period>
      </h1>
      <p className="mt-8 max-w-md text-lead text-muted-foreground">
        The page you were after has moved or never existed.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex h-12 items-center rounded-full bg-ink px-5 text-caption font-medium text-background transition-opacity hover:opacity-90"
        >
          Back home
        </Link>
        <Link
          href="/projects"
          className="inline-flex h-12 items-center rounded-full border border-hairline px-5 text-caption font-medium text-foreground transition-colors hover:border-hairline-strong hover:bg-surface"
        >
          See my work
        </Link>
      </div>
    </Container>
  );
}
