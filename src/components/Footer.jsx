// src/components/Footer.jsx

/**
 * Footer.jsx — Pie de página institucional.
 * Utiliza etiquetas semánticas HTML5 y estructura limpia de Bootstrap.
 */
function Footer() {
  const anioActual = new Date().getFullYear();

  return (
    <footer
      className="bg-dark text-white pt-5 pb-3"
      aria-label="Pie de página de la Municipalidad de Cholchol"
    >
      <div className="container">
        <div className="row g-4 mb-4">
          {/* Columna 1: Información institucional */}
          <div className="col-12 col-md-4">
            <h3 className="h6 fw-bold text-warning mb-3">Municipalidad de Cholchol</h3>
            <address className="text-muted small fst-normal">
              <p className="mb-1">📍 O'Higgins 640, Cholchol</p>
              <p className="mb-1">📞 +56 45 2 123456</p>
              <p className="mb-1">📧 contacto@municholchol.cl</p>
            </address>
          </div>

          {/* Columna 2: Links rápidos */}
          <nav
            className="col-12 col-md-4"
            aria-label="Links de acceso rápido"
          >
            <h3 className="h6 fw-bold text-warning mb-3">Acceso Rápido</h3>
            <ul className="list-unstyled small">
              {[
                "Trámites en Línea",
                "Transparencia Municipal",
                "Concejo Municipal",
                "OIRS - Oficina de Reclamos",
              ].map((link) => (
                <li key={link} className="mb-1">
                  <a href="#inicio" className="text-muted text-decoration-none hover-warning">
                    › {link}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Columna 3: Horarios */}
          <div className="col-12 col-md-4">
            <h3 className="h6 fw-bold text-warning mb-3">Horarios de Atención</h3>
            <ul className="list-unstyled text-muted small">
              <li className="mb-1">🕐 Lunes a Viernes</li>
              <li className="mb-1">⏰ 08:30 – 14:00 hrs</li>
              <li className="mb-1 mt-2">Municipio en Terreno:</li>
              <li>📅 Consulta nuestras noticias</li>
            </ul>
          </div>
        </div>

        <hr className="border-secondary" />

        <p className="text-center text-muted small mb-0">
          © {anioActual} Municipalidad de Cholchol — Región de La Araucanía, Chile.
          Desarrollado con React y Bootstrap.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
