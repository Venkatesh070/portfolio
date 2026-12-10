import { About } from "@/components/sections/About";
import { Capabilities } from "@/components/sections/Capabilities";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Process } from "@/components/sections/Process";
import { Works } from "@/components/sections/Works";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Works />
      <Process />
      <Capabilities />
      <About />
      <Faq />
      <Contact syncWithQuery />
    </>
  );
}
