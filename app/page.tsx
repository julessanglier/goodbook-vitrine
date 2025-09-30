"use client";

import Hero from "./hero";
import Navbar from "./navbar";
import { TeamsSection } from "./team";
import { ConceptSection } from "./concept";
import { Footer } from "./footer";
import { LaunchSection } from "./launch";

export default function Home() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;

    const yOffset = -190;
    const y =
      element.getBoundingClientRect().top + window.pageYOffset + yOffset;

    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navbar
        scrollToConcept={() => scrollToSection("concept")}
        scrollToEquipe={() => scrollToSection("equipe")}
        scrollToLancement={() => scrollToSection("lancement")}
      />
      <Hero discoverClick={() => scrollToSection("concept")} />
      <ConceptSection />
      <LaunchSection/>
      <TeamsSection/>
      <Footer/>
    </div>
  );
}
