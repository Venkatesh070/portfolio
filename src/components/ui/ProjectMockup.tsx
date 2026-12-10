import type { ReactNode } from "react";
import type { MockupVariant } from "@/types";

function WindowChrome({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0c1322] shadow-[0_24px_60px_-36px_rgba(0,0,0,0.85)]">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2.5">
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/10" />
      </div>
      {children}
    </div>
  );
}

function MobileMockup() {
  return (
    <div className="flex min-h-64 items-center justify-center bg-[radial-gradient(circle_at_top,rgba(76,141,255,0.18),transparent_55%)] p-8">
      <div className="w-36 rounded-[1.6rem] border border-white/15 bg-[#10192b] p-2 shadow-[0_20px_40px_-24px_rgba(76,141,255,0.8)]">
        <div className="mb-3 h-3 rounded-full bg-white/10" />
        <div className="space-y-2">
          <div className="h-14 rounded-xl bg-gradient-to-br from-accent/40 to-iris/30" />
          <div className="grid grid-cols-2 gap-2">
            <div className="h-10 rounded-lg bg-white/10" />
            <div className="h-10 rounded-lg bg-white/10" />
            <div className="h-10 rounded-lg bg-white/10" />
            <div className="h-10 rounded-lg bg-white/10" />
          </div>
          <div className="h-8 rounded-lg bg-accent/70" />
        </div>
      </div>
    </div>
  );
}

function ErpMockup() {
  return (
    <WindowChrome>
      <div className="grid min-h-64 grid-cols-[72px_1fr] sm:grid-cols-[96px_1fr]">
        <div className="space-y-2 border-r border-white/10 bg-white/[0.03] p-3">
          <div className="h-2 w-8 rounded bg-accent/70" />
          <div className="h-2 rounded bg-white/15" />
          <div className="h-2 rounded bg-white/10" />
          <div className="h-2 rounded bg-white/10" />
          <div className="h-2 rounded bg-white/10" />
        </div>
        <div className="space-y-3 p-4">
          <div className="flex gap-2">
            <div className="h-7 w-20 rounded-md bg-white/10" />
            <div className="h-7 w-16 rounded-md bg-white/10" />
          </div>
          <div className="space-y-2">
            {["w-full", "w-11/12", "w-4/5", "w-full", "w-3/4"].map((width, index) => (
              <div key={`${width}-${index}`} className="flex items-center gap-2">
                <div className={`h-2 ${width} rounded bg-white/10`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </WindowChrome>
  );
}

function PlatformMockup() {
  return (
    <WindowChrome>
      <div className="min-h-64 space-y-4 bg-[radial-gradient(circle_at_top_right,rgba(139,124,255,0.16),transparent_40%)] p-4">
        <div className="grid grid-cols-3 gap-2">
          <div className="h-14 rounded-xl border border-white/10 bg-white/[0.04]" />
          <div className="h-14 rounded-xl border border-accent/20 bg-accent/10" />
          <div className="h-14 rounded-xl border border-white/10 bg-white/[0.04]" />
        </div>
        <div className="h-24 rounded-xl border border-white/10 bg-white/[0.03]" />
        <div className="flex items-center gap-2">
          {["Build", "Test", "Deploy"].map((step, index) => (
            <div key={step} className="flex flex-1 items-center gap-2">
              <div className="h-2 flex-1 rounded-full bg-accent/50" />
              <span className="sr-only">
                {index + 1}. {step}
              </span>
            </div>
          ))}
        </div>
      </div>
    </WindowChrome>
  );
}

export function ProjectMockup({ variant }: { variant: MockupVariant }) {
  return (
    <figure className="overflow-hidden">
      <div aria-hidden="true">
        {variant === "mobile" ? <MobileMockup /> : null}
        {variant === "erp" ? <ErpMockup /> : null}
        {variant === "platform" ? <PlatformMockup /> : null}
      </div>
      <figcaption className="px-1 pt-3 text-xs text-faint">Preview layout</figcaption>
    </figure>
  );
}
