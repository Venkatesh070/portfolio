import { Button } from "@/components/ui/Button";

export function SectionCta({ title, text }: { title: string; text: string }) {
  return (
    <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-5 sm:flex-row sm:items-center">
      <div>
        <p className="font-medium text-foreground">{title}</p>
        <p className="mt-1 max-w-xl text-sm leading-6 text-muted">{text}</p>
      </div>
      <Button href="/contact" variant="secondary">
        Start a Project
      </Button>
    </div>
  );
}
