// src/pages/Home.jsx
import { useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";

/**
 * Home.jsx — Página principal  
 * Integra todos los componentes y aplica el patrón Container-Presenter.
 *   - Home (Container): orquesta los componentes y maneja efectos globales.
 *   - Componentes hijos (Presenters): reciben props y renderizan UI.
 */
function Home() {

  // CICLO DE VIDA: useEffect — al montar la página
  // Cambia el título del documento dinámicamente
  // MODIFICACIÓN DOM (extra): Actualiza el <title> del documento

  useEffect(() => {
    document.title = "Municipalidad de Cholchol — Inicio";

    // Cleanup: restaura el título al desmontar el componente
    return () => {
      document.title = "Municipalidad de Cholchol";
    };
  }, []);

  return (
    <>
      {/* Navbar con detección de scroll */}
      <Navbar />

      {/* Contenido principal — etiqueta semántica HTML5 */}
      <main id="contenido-principal" aria-label="Contenido principal del sitio">
        {/* Hero: banner, servicios y noticias */}
        <Hero />

        {/* Formulario de contacto con validación en tiempo real */}
        <ContactForm />
      </main>

      {/* Pie de página */}
      <Footer />
    </>
  );
}

export default Home;
