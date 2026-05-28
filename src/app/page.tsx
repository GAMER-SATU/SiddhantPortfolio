import ClientPageWrapper from "@/components/ClientPageWrapper";
import Hero from "@/components/Hero";
import BentoOverview from "@/components/BentoOverview";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import Awards from "@/components/Awards";
import Footer from "@/components/Footer";
import Projects from "@/components/Projects";
import ProcessBrain from "@/components/ProcessBrain";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background text-foreground selection:bg-accent-primary selection:text-black">
      <ClientPageWrapper>
        <Hero />
        <ProcessBrain />
        <BentoOverview />
        <About />
        <Experience />
        <Projects />
        <Education />
        <Skills />
        <Awards />
        <Footer />
      </ClientPageWrapper>
    </main>
  );
}
