import { Cloud, Layers, Monitor, Server, Smartphone, Timer } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/SectionHeading";

const cards: {
  eyebrow: string;
  title: string;
  text: string;
  icon: LucideIcon;
  className: string;
}[] = [
  {
    eyebrow: "Experience",
    title: "5+ Years",
    text: "Professional software development.",
    icon: Timer,
    className: "sm:col-span-2 lg:col-span-4 lg:row-span-2",
  },
  {
    eyebrow: "Mobile engineering",
    title: "React Native / Flutter",
    text: "Cross-platform mobile development.",
    icon: Smartphone,
    className: "lg:col-span-4",
  },
  {
    eyebrow: "Web engineering",
    title: "React / Next.js",
    text: "Modern web application architecture.",
    icon: Monitor,
    className: "lg:col-span-4",
  },
  {
    eyebrow: "Backend systems",
    title: "Node.js / NestJS",
    text: "Scalable APIs and backend services.",
    icon: Server,
    className: "lg:col-span-4",
  },
  {
    eyebrow: "Cloud engineering",
    title: "AWS / Firebase",
    text: "Deployment and infrastructure.",
    icon: Cloud,
    className: "lg:col-span-4",
  },
  {
    eyebrow: "Product development",
    title: "Idea to Production",
    text: "End-to-end product development.",
    icon: Layers,
    className: "sm:col-span-2 lg:col-span-4",
  },
];

export function Bento() {
  return (
    <section aria-label="Engineering focus" className="pb-8 sm:pb-16">
      <Container>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {cards.map((card) => (
            <article key={card.eyebrow} className={`gradient-frame rounded-3xl p-px ${card.className}`}>
              <div className="group flex h-full flex-col justify-between rounded-[calc(1.5rem-1px)] bg-[#0b1120] p-6 transition duration-300 hover:-translate-y-1 hover:bg-[#10182a]">
                <card.icon
                  aria-hidden="true"
                  className="h-5 w-5 text-cyan transition duration-300 group-hover:text-accent-bright"
                  strokeWidth={1.75}
                />
                <div className="mt-10">
                  <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
                    {card.eyebrow}
                  </p>
                  <p className="mt-3 text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                    {card.title}
                  </p>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-muted">{card.text}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
