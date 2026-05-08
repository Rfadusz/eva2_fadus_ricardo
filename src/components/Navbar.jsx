// src/components/Navbar.jsx
import { useState, useEffect } from "react";
import logoMuni from '../assets/cholchol_logo.png';
// (Asegúrate de poner .jpg o .png según tu imagen)

/**
 * Navbar.jsx — Barra de navegación responsiva con scroll detection.
 * Bootstrap: navbar-expand-lg, navbar-dark, sticky-top.
 */
function Navbar() {
  // Estado para detectar si el usuario hizo scroll (cambia el fondo del nav)
  const [scrolled, setScrolled] = useState(false);

  // ---------------------------------------------------------------
  // CICLO DE VIDA: useEffect — se ejecuta al montar el componente.
  // Agrega y limpia el event listener de scroll correctamente.
  // ---------------------------------------------------------------
  useEffect(() => {
    // EVENTO 1 — onScroll detecta cuando el usuario hace scroll
    // MODIFICACIÓN DOM 1 — Cambia la clase CSS del navbar dinámicamente
    const handleScroll = () => {
      setScrolled(window.scrollY > 60); // true si bajó más de 60px
    };

    window.addEventListener("scroll", handleScroll);

    // Cleanup: evita memory leaks al desmontar el componente
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []); // [] = solo se ejecuta una vez al montar

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-dark sticky-top transition-navbar ${
        scrolled ? "navbar-scrolled" : "navbar-transparent"
      }`}
      aria-label="Navegación principal de la Municipalidad de Cholchol"
      role="navigation"
    >
      <div className="container">
        {/* Logo y nombre */}
        <a className="navbar-brand d-flex align-items-center gap-2" href="#inicio">
          <img
            src={logoMuni}
            alt="Escudo de la Municipalidad de Cholchol"
            width="36"
            height="36"
          />
          <span className="fw-bold">
            Municipalidad <span className="text-warning">Cholchol</span>
          </span>
        </a>

        {/* Botón hamburguesa para móvil */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menuPrincipal"
          aria-controls="menuPrincipal"
          aria-expanded="false"
          aria-label="Abrir menú de navegación"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links de navegación */}
        <div className="collapse navbar-collapse" id="menuPrincipal">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-1">
            {["inicio", "servicios", "noticias", "contacto"].map((seccion) => (
              <li className="nav-item" key={seccion}>
                <a
                  className="nav-link text-capitalize px-3"
                  href={`#${seccion}`}
                  aria-label={`Ir a la sección ${seccion}`}
                >
                  {seccion}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
