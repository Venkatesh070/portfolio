import { services } from "@/data/services";
import { ServiceCard } from "@/components/ui/ServiceCard";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-24 bg-[#070707] px-5 py-20 text-white sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="mx-auto w-fit rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs text-[#cfcfcf]">
          Services
        </p>
        <h2 id="services-title" className="mt-5 text-center text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
          Mobile. Web. APIs. Cloud.
        </h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
