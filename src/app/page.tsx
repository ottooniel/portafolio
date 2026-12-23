import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Stack from "@/components/Stack";

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenido" tabIndex={-1} className="outline-none">
        <Hero />
        <Projects />
        {/* HeaderState usa data-band para pasar el encabezado a su versión clara. */}
        <div data-band="light" className="bg-bone">
          <Experience />
          <About />
        </div>
        {/* Stack sale en la fase 7.5; se conserva aquí para no adelantar esa fase. */}
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
