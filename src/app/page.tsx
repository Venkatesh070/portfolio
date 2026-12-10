import { Capabilities } from "@/components/sections/Capabilities";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Process } from "@/components/sections/Process";
import { WireField } from "@/components/sections/WireField";
import { Works } from "@/components/sections/Works";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Works />
      <Process />
      <Capabilities />
      <Faq />
      <WireField />
    </>
  );
}
