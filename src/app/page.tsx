import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Leadership } from "@/components/Leadership";
import { Research } from "@/components/Research";
import { ResumeCTA } from "@/components/ResumeCTA";
import { Skills } from "@/components/Skills";
import { StatsStrip } from "@/components/StatsStrip";
import { TopNav } from "@/components/TopNav";

export default function Home() {
  return (
    <>
      <TopNav />
      <main>
        <Hero />
        <StatsStrip />
        <About />
        <FeaturedProjects />
        <ExperienceTimeline />
        <Leadership />
        <Research />
        <Skills />
        <ResumeCTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
