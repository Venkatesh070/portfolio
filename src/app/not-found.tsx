import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/SectionHeading";

export default function NotFound() {
  return (
    <Container className="py-28">
      <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">404</p>
      <h1 className="mt-3 text-4xl font-medium tracking-tight">This page is not on the site.</h1>
      <p className="mt-4 max-w-lg text-muted">
        The link may be out of date. Browse works, projects or send a project enquiry instead.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/">Back home</Button>
        <Button href="/works">Works</Button>
        <Button href="/contact">Contact</Button>
      </div>
    </Container>
  );
}
