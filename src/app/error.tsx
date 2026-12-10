"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/SectionHeading";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Container className="py-28">
      <h1 className="text-4xl font-medium tracking-tight">Something went wrong.</h1>
      <p className="mt-4 max-w-lg text-muted">
        The page could not be displayed. You can try again or return home.
      </p>
      <div className="mt-8 flex gap-3">
        <Button type="button" onClick={() => reset()}>
          Try again
        </Button>
        <Button href="/#home" variant="secondary">
          Back home
        </Button>
      </div>
    </Container>
  );
}
