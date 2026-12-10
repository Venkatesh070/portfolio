import { contactHref } from "@/lib/utils";
import type { Service } from "@/types";

const art: Record<Service["icon"], string> = {
  mobile: "phone",
  web: "layout",
  backend: "api",
  saas: "orbit",
  cloud: "cloud",
  maintenance: "tune",
};

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#120818] shadow-[inset_0_80px_80px_-40px_rgba(124,58,237,0.55)]">
      <ServiceArt kind={art[service.icon]} />
      <div className="px-5 pt-2 pb-6">
        <h3 className="text-lg font-semibold text-white">{service.title}</h3>
        <p className="mt-2 text-sm leading-6 text-[#b7a9c9]">{service.description}</p>
        <a href={contactHref(service.inquiryType)} className="mt-4 inline-flex text-sm font-medium text-white">
          Discuss your project →
        </a>
      </div>
    </article>
  );
}

function ServiceArt({ kind }: { kind: string }) {
  return (
    <div className="relative h-40 overflow-hidden bg-[radial-gradient(circle_at_50%_0%,#7c3aed,transparent_70%)]">
      <div className="absolute inset-6 rounded-2xl border border-white/10 bg-[#1a1028]/80 p-4">
        {kind === "phone" ? (
          <div className="mx-auto h-full w-16 rounded-xl border border-violet-200/30 bg-violet-400/20" />
        ) : null}
        {kind === "layout" ? (
          <div className="grid h-full grid-cols-3 gap-2">
            <div className="col-span-2 rounded-lg bg-violet-300/30" />
            <div className="rounded-lg bg-violet-200/20" />
            <div className="col-span-3 rounded-lg bg-violet-400/20" />
          </div>
        ) : null}
        {kind === "api" ? (
          <p className="font-mono text-xs leading-6 text-violet-100/80">{`{ api: "rest" }\nnode / nest`}</p>
        ) : null}
        {kind === "orbit" ? (
          <div className="grid h-full place-items-center">
            <span className="h-16 w-16 rounded-full border border-violet-200/40 shadow-[0_0_0_14px_rgba(167,139,250,0.15)]" />
          </div>
        ) : null}
        {kind === "cloud" ? (
          <div className="mt-6 h-16 rounded-full bg-violet-300/25" />
        ) : null}
        {kind === "tune" ? (
          <div className="space-y-2 pt-4">
            <div className="h-2 w-3/4 rounded bg-violet-200/40" />
            <div className="h-2 w-1/2 rounded bg-violet-200/25" />
            <div className="h-2 w-2/3 rounded bg-violet-200/30" />
          </div>
        ) : null}
      </div>
    </div>
  );
}
