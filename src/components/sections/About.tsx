import { education, experience } from "@/data/experience";
import { Reveal } from "@/components/ui/Reveal";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-20 border-t border-black/10 bg-[#f4f2ee] px-5 py-20 text-[#0e0e0e] sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
        <h2 id="about-title" className="max-w-4xl text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
          I&apos;m Venkatesh. I care about the system holding together after the first release.
        </h2>
        <div className="mt-8 max-w-2xl space-y-4 text-base leading-7 text-[#3a3a3a]">
          <p>
            I have 4.5+ years of professional experience building mobile applications, web platforms, and backend systems with React Native, Flutter, Next.js, Node.js, and NestJS.
          </p>
          <p>
            I work remotely with startups, agencies, and businesses, and I stay on the project through deployment.
          </p>
        </div>
        </Reveal>
        <div id="experience" className="mt-14">
          <h3 className="text-sm tracking-[0.16em] text-[#5c5854] uppercase">Experience</h3>
          <ol className="mt-4">
            {experience.map((entry) => (
              <li key={`${entry.organization}-${entry.period}`} className="grid gap-2 border-t border-black/10 py-5 sm:grid-cols-[200px_1fr]">
                <p className="text-sm text-[#5c5854]">{entry.period}</p>
                <div>
                  <p className="font-medium">{entry.title}</p>
                  <p className="mt-1 text-sm text-[#5c5854]">
                    {entry.organization} · {entry.location}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-[#5c5854]">
            {education.credential} · {education.school} · {education.period}
          </p>
        </div>
        <div className="mt-12 rounded-[1.6rem] bg-white p-6 sm:flex sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="text-sm text-[#5c5854]">Résumé</p>
            <p className="mt-1 text-2xl font-semibold">Venkatesh Thanneeru</p>
            <p className="mt-2 max-w-md text-sm text-[#3a3a3a]">
              Mobile and web developer. Experience, education, and tools on the PDF.
            </p>
          </div>
          <a
            href="/Venkatesh-Thanneeru-Resume.pdf"
            download="Venkatesh-Thanneeru-Resume.pdf"
            className="mt-6 inline-flex rounded-full bg-[#0e0e0e] px-5 py-3 text-sm text-white sm:mt-0"
          >
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
}
