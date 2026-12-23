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
        <Experience />
        <About />
        {/* Stack sale en la fase 7.5; se conserva aquí para no adelantar esa fase. */}
        <Stack />
        {/* Banda temporal de la 7.4: prueba el tema claro del encabezado hasta la 7.8. */}
        <div data-band="light" aria-hidden="true" className="h-[50vh] bg-bone" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
