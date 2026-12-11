import Link from "next/link";
import { getProject } from "@/data/projects";

export function FeaturedStudy() {
  const project = getProject("sathya");
  if (!project) return null;

  return (
    <section aria-labelledby="featured-title" className="relative overflow-hidden bg-black px-5 py-20 text-white sm:px-8 sm:py-28">
      <div className="pointer-events-none absolute top-0 left-0 h-72 w-72 rounded-full bg-[#1d4ed8]/30 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="w-fit rounded-full border border-white/15 px-3 py-1 text-xs text-[#d4d4d4]">Case Study</p>
          <h2
            id="featured-title"
            className="mt-6 text-6xl leading-[0.9] font-black tracking-[-0.05em] text-[#f3efc4] sm:text-7xl"
            style={{ WebkitTextStroke: "4px #050505", paintOrder: "stroke fill" }}
          >
            Sathya
          </h2>
          <Link
            href={`/works?from=case#work-${project.slug}`}
            className="mt-6 inline-flex rounded-xl bg-[#3b82f6] px-4 py-2 text-sm font-bold tracking-wide text-white"
          >
            CASE STUDY
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-6 text-[#cfcfcf]">{project.summary}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {project.technologies.slice(0, 4).map((item) => (
              <li key={item} className="rounded-full border border-white/15 px-3 py-1 text-xs text-[#e5e5e5]">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto h-[460px] w-full max-w-lg" aria-hidden="true">
          <Phone className="absolute top-8 left-0 w-[210px] -rotate-12 sm:w-[240px]" title="Sathya" lines={["Commerce", "Donations", "Festivals"]} />
          <Phone className="absolute top-0 right-0 w-[210px] rotate-6 sm:w-[240px]" title="Admin" lines={["Orders", "Content", "Payments"]} />
        </div>
      </div>
    </section>
  );
}

function Phone({ className, title, lines }: { className: string; title: string; lines: string[] }) {
  return (
    <div className={`${className} rounded-[2rem] border border-white/15 bg-[#111] p-2 shadow-2xl`}>
      <div className="rounded-[1.6rem] bg-gradient-to-b from-[#172033] to-[#0c1018] p-4">
        <p className="text-xs text-white/50">9:41</p>
        <p className="mt-4 text-lg font-semibold">{title}</p>
        <ul className="mt-4 space-y-2">
          {lines.map((line) => (
            <li key={line} className="rounded-xl bg-white/10 px-3 py-3 text-sm">
              {line}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
