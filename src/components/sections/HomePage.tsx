import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { HeroSection } from "./HeroSection";
import { HighlightsSection } from "./HighlightsSection";
import { ProductsSection } from "../products/ProductsSection";
import { ExperienceSection } from "../experience/ExperienceSection";
import { AboutSection } from "./AboutSection";
import { SkillsSection } from "./SkillsSection";
import { EngineeringHighlightsSection } from "./EngineeringHighlightsSection";
import { EducationSection } from "./EducationSection";
import { ContactSection } from "./ContactSection";

export function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace(/^#/, "");
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, [hash]);

  return (
    <>
      <HeroSection />
      <HighlightsSection />
      <ProductsSection />
      <ExperienceSection />
      <AboutSection />
      <SkillsSection />
      <EngineeringHighlightsSection />
      <EducationSection />
      <ContactSection />
    </>
  );
}
