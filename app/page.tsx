import Hero from "@/components/sections/Hero";
import TrustStats from "@/components/sections/TrustStats";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import ProcessSteps from "@/components/sections/ProcessSteps";
import FinalCTA from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <main className="bg-white">
      <Hero />
      <TrustStats />
      <FeaturedProjects />
      <ProcessSteps />
      <FinalCTA />
    </main>
  );
}