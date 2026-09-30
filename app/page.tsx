import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import TechMarquee from "@/components/TechMarquee";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero /><TechMarquee /><About /><TechStack /><Skills /><Projects /><Certifications /><Contact />
      </main>
      <footer className="border-t border-line py-10 text-center text-sm text-muted">Built with Next.js, Tailwind CSS and Framer Motion.</footer>
    </>
  );
}
