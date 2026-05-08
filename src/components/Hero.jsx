// src/components/Hero.jsx
import { useState } from "react";

/**
 * Hero.jsx — Sección principal (banner) de la página.
 * Contiene eventos de interacción y modificación dinámica del DOM.
 */

// Datos de las tarjetas de servicios destacados
const SERVICIOS_DESTACADOS = [
  {
    id: 1,
    icono: "🏛️",
    titulo: "Trámites en Línea",
    descripcion: "Accede a certificados, permisos y solicitudes sin salir de casa.",
    color: "#1a4b7a",
  },
  {
    id: 2,
    icono: "📢",
    titulo: "Noticias Municipales",
    descripcion: "Mantente informado con las últimas noticias de nuestra comuna.",
    color: "#2d6a4f",
  },
  {
    id: 3,
    icono: "🗺️",
    titulo: "Mapa Comunal",
    descripcion: "Explora los sectores, rutas y lugares de interés de Cholchol.",
    color: "#7b2d00",
  },
];

function Hero() {
  // Estado para controlar qué tarjeta de servicio está en hover
  // MODIFICACIÓN DOM 2 — Resalta dinámicamente la tarjeta activa
  const [servicioActivo, setServicioActivo] = useState(null);

  // Estado para mostrar/ocultar un banner de alerta dinámica
  // MODIFICACIÓN DOM 3 — Agrega/elimina el banner de alerta del DOM
  const [mostrarAlerta, setMostrarAlerta] = useState(true);

  // Estado para el contador de visitas (simulado)
  // MODIFICACIÓN DOM 4 — Actualiza el texto del contador en el DOM
  const [contadorClics, setContadorClics] = useState(0);


  // EVENTO 2 — onMouseEnter: activa el resalte de tarjeta de servicio
  
  const handleMouseEnter = (idServicio) => {
    setServicioActivo(idServicio); // MODIFICACIÓN DOM 2
  };


  // EVENTO 3 — onMouseLeave: desactiva el resalte de la tarjeta

  const handleMouseLeave = () => {
    setServicioActivo(null);
  };


  // EVENTO 4 — onClick en botón "Conoce más": incrementa contador

  const handleConoceMas = () => {
    setContadorClics((prev) => prev + 1); // MODIFICACIÓN DOM 4
  };


  // Función para cerrar la alerta (usada con onClick en la X)
  // MODIFICACIÓN DOM 3 — Remueve el elemento alerta del DOM

  const cerrarAlerta = () => {
    setMostrarAlerta(false);
  };

  return (
    <section id="inicio" aria-label="Sección principal">
      {/* ── Alerta dinámica (MODIFICACIÓN DOM 3) ── */}
      {mostrarAlerta && (
        <div
          className="alert alert-warning alert-dismissible fade show mb-0 rounded-0 text-center"
          role="alert"
          aria-live="polite"
        >
          <strong>📢 Aviso:</strong> La municipalidad atenderá en horario especial del 12 al 15 de mayo.
          {/* EVENTO 5 — onClick en botón cerrar alerta */}
          <button
            type="button"
            className="btn-close"
            aria-label="Cerrar alerta"
            onClick={cerrarAlerta} // EVENTO 5
          ></button>
        </div>
      )}

      {/* ── Banner / Hero principal ── */}
      <header
        className="hero-banner d-flex align-items-center justify-content-center text-white text-center"
        style={{ minHeight: "85vh", background: "linear-gradient(135deg, #0d2137 0%, #1a4b7a 60%, #2d6a4f 100%)" }}
      >
        <div className="container py-5">
          <p className="text-warning fw-semibold fs-6 text-uppercase letter-spacing mb-2">
            Municipalidad de Cholchol — La Araucanía
          </p>
          <h1 className="display-3 fw-bold mb-3">
            Construyendo juntos <br />
            <span className="text-warning">nuestra comunidad</span>
          </h1>
          <p className="lead mb-4 mx-auto" style={{ maxWidth: "600px" }}>
            Bienvenido al sitio oficial de la Municipalidad de Cholchol. Aquí encontrarás
            servicios, noticias y toda la información de tu comuna.
          </p>

          {/* Botón con contador — EVENTO 4 y MODIFICACIÓN DOM 4 */}
          <button
            className="btn btn-warning btn-lg fw-bold px-5 me-3"
            onClick={handleConoceMas}
            aria-label="Conoce más sobre la municipalidad"
          >
            Conoce más{" "}
            {contadorClics > 0 && (
              <span className="badge bg-dark ms-1">{contadorClics}</span>
            )}
          </button>
          <a
            href="#contacto"
            className="btn btn-outline-light btn-lg px-5"
            aria-label="Ir al formulario de contacto"
          >
            Contáctanos
          </a>
        </div>
      </header>

      {/* ── Tarjetas de servicios con hover interactivo ── */}
      <section
        id="servicios"
        className="py-5 bg-light"
        aria-labelledby="titulo-servicios"
      >
        <div className="container">
          <h2 id="titulo-servicios" className="text-center fw-bold mb-2 text-dark">
            Servicios Municipales
          </h2>
          <p className="text-center text-muted mb-5">
            Accede a los principales servicios de la Municipalidad de Cholchol
          </p>

          <div className="row g-4 justify-content-center">
            {SERVICIOS_DESTACADOS.map((servicio) => {
              const estaActivo = servicioActivo === servicio.id;
              return (
                <div className="col-12 col-md-6 col-lg-4" key={servicio.id}>
                  {/*
                   * EVENTO 2 — onMouseEnter
                   * EVENTO 3 — onMouseLeave
                   * MODIFICACIÓN DOM 2 — cambia estilo de la tarjeta activa
                   */}
                  <article
                    className={`card h-100 border-0 shadow-sm text-center p-4 transition-card ${
                      estaActivo ? "card-activa" : ""
                    }`}
                    onMouseEnter={() => handleMouseEnter(servicio.id)}
                    onMouseLeave={handleMouseLeave}
                    style={{
                      borderTop: `4px solid ${servicio.color}`,
                      transform: estaActivo ? "translateY(-8px)" : "translateY(0)",
                      transition: "transform 0.3s ease, box-shadow 0.3s ease",
                      boxShadow: estaActivo
                        ? `0 12px 32px ${servicio.color}40`
                        : "0 2px 8px rgba(0,0,0,0.1)",
                    }}
                    aria-label={`Servicio: ${servicio.titulo}`}
                  >
                    <div className="card-body">
                      <span
                        className="d-inline-block mb-3"
                        style={{ fontSize: "3rem" }}
                        aria-hidden="true"
                      >
                        {servicio.icono}
                      </span>
                      <h3 className="h5 fw-bold mb-2" style={{ color: servicio.color }}>
                        {servicio.titulo}
                      </h3>
                      <p className="text-muted small mb-0">{servicio.descripcion}</p>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Sección de noticias ── */}
      <section id="noticias" className="py-5" aria-labelledby="titulo-noticias">
        <div className="container">
          <h2 id="titulo-noticias" className="text-center fw-bold mb-5">
            Últimas Noticias
          </h2>
          <div className="row g-4">
            {[
              {
                titulo: "Pavimentación del sector norte",
                fecha: "2 mayo 2025",
                resumen: "Se iniciaron las obras de pavimentación en el sector norte de la ciudad...",
                img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&q=80",
              },
              {
                titulo: "Feria de emprendimiento comunal",
                fecha: "28 abril 2025",
                resumen: "La municipalidad organiza la primera feria de emprendedores locales...",
                img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=80",
              },
              {
                titulo: "Talleres culturales gratuitos",
                fecha: "20 abril 2025",
                resumen: "Inscríbete en los talleres de arte, música y artesanía mapuche...",
                img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&q=80",
              },
            ].map((noticia, idx) => (
              <div className="col-12 col-md-4" key={idx}>
                <article className="card h-100 border-0 shadow-sm overflow-hidden">
                  <img
                    src={noticia.img}
                    className="card-img-top"
                    alt={`Imagen de la noticia: ${noticia.titulo}`}
                    style={{ height: "180px", objectFit: "cover" }}
                  />
                  <div className="card-body">
                    <small className="text-muted">{noticia.fecha}</small>
                    <h3 className="h6 fw-bold mt-1">{noticia.titulo}</h3>
                    <p className="small text-muted">{noticia.resumen}</p>
                    <a href="#noticias" className="btn btn-sm btn-outline-primary mt-auto">
                      Leer más
                    </a>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
}

export default Hero;
