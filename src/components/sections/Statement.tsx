const points = ["Mobile engineering", "Backend systems", "Cloud deployment"];

export function Statement() {
  return (
    <section aria-label="Engineering focus" className="relative overflow-hidden bg-black text-white">
      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl items-center px-5 py-24 sm:px-8">
        <div
          className="pointer-events-none absolute top-1/2 left-[48%] h-[min(86vw,680px)] w-[min(86vw,680px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_32%_28%,#efeaff_0%,#9a90ff_16%,#5b46f0_42%,#2a1878_68%,#07060f_82%)] shadow-[inset_-50px_-40px_80px_rgba(0,0,0,0.35)]"
          aria-hidden="true"
        />
        <div className="relative grid w-full items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <h2 className="max-w-3xl text-5xl leading-[0.92] font-semibold tracking-[-0.045em] sm:text-7xl lg:text-[5.6rem]">
            I build
            <br />
            scalable
            <br />
            <span className="text-white/45">products</span>
            <br />
            that ship.
          </h2>
          <div className="lg:pt-24">
            <ul className="space-y-3 text-sm text-white/80 sm:text-base">
              {points.map((point, index) => (
                <li key={point} className="flex items-center gap-3">
                  <span className={index === 0 ? "h-1.5 w-1.5 rounded-full bg-white" : "h-1.5 w-1.5 rounded-full bg-white/25"} />
                  <span className={index === 0 ? "text-white" : "text-white/55"}>{point}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-xs text-sm text-white/45 italic">
              End-to-end product development, from the first screen to production.
            </p>
          </div>
        </div>
        <p className="absolute bottom-8 left-5 hidden items-center gap-4 text-[11px] tracking-[0.28em] text-white/50 uppercase sm:left-8 sm:flex">
          <span className="h-px w-10 bg-white/30" />
          Venkatesh — Mobile & Web Developer
        </p>
        <p className="absolute top-1/2 right-3 hidden -translate-y-1/2 text-[10px] tracking-[0.35em] text-white/40 uppercase [writing-mode:vertical-rl] lg:block">
          Scroll to explore
        </p>
      </div>
    </section>
  );
}
