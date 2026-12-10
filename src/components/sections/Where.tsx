import { experience, education } from "@/data/experience";

export function Where() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-white/10 bg-black px-5 py-20 text-white sm:px-10 sm:py-28">
      <p className="text-sm tracking-[0.22em] text-white/45 uppercase">Where</p>
      <h2 id="experience-title" className="mt-4 text-5xl tracking-[-0.045em] sm:text-7xl">
        Hyderabad
      </h2>
      <p className="mt-4 max-w-md text-sm leading-6 text-white/60">
        The base. Ideas get scoped here, then they get built and shipped.
      </p>
      <ol className="mt-14 max-w-3xl">
        {experience.map((entry) => (
          <li key={`${entry.organization}-${entry.period}`} className="grid gap-2 border-t border-white/10 py-5 sm:grid-cols-[180px_1fr]">
            <p className="font-mono text-xs text-white/40">{entry.period}</p>
            <div>
              <p>{entry.title}</p>
              <p className="mt-1 text-sm text-white/50">
                {entry.organization} · {entry.location}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-sm text-white/40">
        {education.credential} · {education.school} · {education.period}
      </p>
    </section>
  );
}
