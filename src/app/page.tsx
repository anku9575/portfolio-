import Cursor from "@/components/Cursor";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PageWrapper from "@/components/PageWrapper";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Services from "@/components/sections/Services";
import ToolsAndTech from "@/components/sections/ToolsAndTech";
import Testimonials from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <>
      <Cursor />
      <Navbar />
      <PageWrapper>
        <main className="flex flex-col overflow-hidden w-full">
          <Hero />
          <About />
          <ToolsAndTech />
          <Projects />
          <Experience />
          <Services />
          <Testimonials />
          <Contact />
        </main>
      </PageWrapper>
      <Footer />
    </>
  );
}
