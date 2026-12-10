export function Manifesto() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-20 border-t border-white/10 bg-black px-5 py-20 text-white sm:px-10 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <h2 id="about-title" className="text-[clamp(3.4rem,8vw,7rem)] leading-[0.86] font-medium tracking-[-0.05em]">
          Venkatesh
          <span className="text-[#2f6bff]">.</span>
        </h2>
        <div className="grid gap-10 sm:grid-cols-2">
          <div>
            <p className="text-xs tracking-[0.22em] text-white/40 uppercase">Practice</p>
            <p className="mt-4 text-sm leading-7 text-white/75">
              5+ years of professional software development across mobile applications, web platforms, and backend systems.
            </p>
          </div>
          <div>
            <p className="text-xs tracking-[0.22em] text-white/40 uppercase">Method</p>
            <p className="mt-4 text-sm leading-7 text-white/75">
              React Native, Flutter, Next.js, Node.js, and NestJS. Cloud work on AWS and Firebase sits in the same build, not as a later handoff.
            </p>
          </div>
        </div>
      </div>
      <p className="mt-16 max-w-3xl text-2xl leading-snug tracking-[-0.03em] text-white/90 sm:text-4xl">
        The work is the interface, the API, the data, and a release path the next person can still read.
      </p>
      <a
        href="/Venkatesh-Thanneeru-Resume.pdf"
        download="Venkatesh-Thanneeru-Resume.pdf"
        className="mt-8 inline-flex text-sm text-white underline decoration-white/30 underline-offset-4"
      >
        Download resume
      </a>
    </section>
  );
}
