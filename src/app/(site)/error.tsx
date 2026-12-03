"use client";

import { Container } from "@/components/layout/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Period } from "@/components/ui/period";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Container className="flex min-h-[70vh] flex-col justify-center py-24">
      <Eyebrow>
        <span className="text-signal">(500)</span>
        Something broke
      </Eyebrow>
      <h1 className="mt-8 max-w-3xl text-display font-semibold text-foreground text-balance">
        <Period>That wasn&rsquo;t meant to happen</Period>
      </h1>
      {error.digest ? (
        <p className="mt-6 font-mono text-caption text-muted-foreground">
          Ref: {error.digest}
        </p>
      ) : null}
      <button
        type="button"
        onClick={reset}
        className="mt-10 inline-flex h-12 w-fit items-center rounded-full bg-ink px-5 text-caption font-medium text-background transition-opacity hover:opacity-90"
      >
        Try again
      </button>
    </Container>
  );
}
