import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { About } from "@/components/sections/About";
import { Beyond } from "@/components/sections/Beyond";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Featured } from "@/components/sections/Featured";
import { Hero } from "@/components/sections/Hero";
import { Journey } from "@/components/sections/Journey";
import { Process, Projects, Skills } from "@/components/sections/Lab";
import { Achievements, Certifications } from "@/components/sections/Recognition";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Featured />
        <Experience />
        <Projects />
        <Skills />
        <Process />
        <Journey />
        <Achievements />
        <Certifications />
        <Beyond />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
