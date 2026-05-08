// src/components/ContactForm.jsx
import { useState } from "react";

/**
 * ContactForm.jsx — Formulario de contacto con validación en tiempo real.
 
 * Criterios cubiertos:
 *  - punto 2: Formulario completamente funcional con validaciones en tiempo real
 *         para todos los campos, mostrando mensajes de error o éxito.
 *  - punto 1 (EVENTO 6): onSubmit del formulario.
 *  - punto 3 (MODIFICACIÓN DOM 5): Muestra/oculta el mensaje de éxito dinámicamente.
 */

// Estado inicial del formulario (valores en blanco)
const ESTADO_INICIAL_FORMULARIO = {
  nombre: "",
  correo: "",
  mensaje: "",
};

// Funciones de validación puras — fácilmente testeables y reutilizables
const validarNombre = (valor) => {
  if (!valor.trim()) return "El nombre es obligatorio.";
  if (valor.trim().length < 3) return "El nombre debe tener al menos 3 caracteres.";
  return ""; // Sin error
};

const validarCorreo = (valor) => {
  if (!valor.trim()) return "El correo electrónico es obligatorio.";
  // Expresión regular estándar para validar formato de email
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(valor)) return "Ingresa un correo electrónico válido.";
  return "";
};

const validarMensaje = (valor) => {
  if (!valor.trim()) return "El mensaje es obligatorio.";
  if (valor.trim().length < 10) return "El mensaje debe tener al menos 10 caracteres.";
  return "";
};

function ContactForm() {
  // Estado de los valores del formulario
  const [camposFormulario, setCamposFormulario] = useState(ESTADO_INICIAL_FORMULARIO);

  // Estado de los errores (uno por campo)
  const [errores, setErrores] = useState({
    nombre: "",
    correo: "",
    mensaje: "",
  });

  // Estado para saber si el campo fue "tocado" (así no mostramos error antes de interactuar)
  const [camposTocados, setCamposTocados] = useState({
    nombre: false,
    correo: false,
    mensaje: false,
  });

  // Estado para mostrar el mensaje de éxito al enviar
  // MODIFICACIÓN DOM 5 — muestra/oculta el mensaje de confirmación
  const [enviado, setEnviado] = useState(false);

  // Estado para el botón de envío (evitar doble click)
  const [enviando, setEnviando] = useState(false);


  // Mapeo de campo → función de validación correspondiente
  
  const validadores = {
    nombre: validarNombre,
    correo: validarCorreo,
    mensaje: validarMensaje,
  };


  // EVENTO DE CAMBIO (onChange) — Validación en tiempo real
  // Se ejecuta cada vez que el usuario escribe en cualquier campo

  const handleChange = (evento) => {
    const { name, value } = evento.target;

    // Actualiza el valor del campo
    setCamposFormulario((prev) => ({ ...prev, [name]: value }));

    // Valida en tiempo real solo si el campo ya fue tocado
    if (camposTocados[name]) {
      const mensajeError = validadores[name](value);
      setErrores((prev) => ({ ...prev, [name]: mensajeError }));
    }
  };


  // EVENTO DE BLUR (onBlur) — Marca el campo como "tocado"
  // Activa la validación en tiempo real al salir del campo

  const handleBlur = (evento) => {
    const { name, value } = evento.target;

    // Marca el campo como tocado
    setCamposTocados((prev) => ({ ...prev, [name]: true }));

    // Valida inmediatamente al salir del campo
    const mensajeError = validadores[name](value);
    setErrores((prev) => ({ ...prev, [name]: mensajeError }));
  };


  // EVENTO — onSubmit: valida todos los campos y envía el formulario
  // MODIFICACIÓN DOM 5 — Muestra/oculta el mensaje de éxito

  const handleSubmit = (evento) => {
    evento.preventDefault(); // Previene recarga de página

    // Marca todos los campos como tocados (para mostrar todos los errores)
    setCamposTocados({ nombre: true, correo: true, mensaje: true });

    // Valida todos los campos antes del envío
    const erroresActuales = {
      nombre: validarNombre(camposFormulario.nombre),
      correo: validarCorreo(camposFormulario.correo),
      mensaje: validarMensaje(camposFormulario.mensaje),
    };
    setErrores(erroresActuales);

    // Si existe algún error, detiene el envío
    const hayErrores = Object.values(erroresActuales).some((err) => err !== "");
    if (hayErrores) return;

    // Simula envío (en producción aquí iría un fetch/axios)
    setEnviando(true);
    setTimeout(() => {
      setEnviando(false);
      setEnviado(true); // MODIFICACIÓN DOM 5 — muestra mensaje de éxito
      // Resetea el formulario
      setCamposFormulario(ESTADO_INICIAL_FORMULARIO);
      setCamposTocados({ nombre: false, correo: false, mensaje: false });
      setErrores({ nombre: "", correo: "", mensaje: "" });
    }, 1500);
  };


  // Función auxiliar: determina la clase Bootstrap para el input

  const getInputClass = (campo) => {
    if (!camposTocados[campo]) return "form-control";
    return `form-control ${errores[campo] ? "is-invalid" : "is-valid"}`;
  };

  return (
    <section id="contacto" className="py-5 bg-light" aria-labelledby="titulo-contacto">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <h2 id="titulo-contacto" className="text-center fw-bold mb-2">
              Contáctanos
            </h2>
            <p className="text-center text-muted mb-4">
              Envíanos tu consulta y te responderemos a la brevedad.
            </p>

            {/* ── Mensaje de éxito (MODIFICACIÓN DOM 5) ── */}
            {enviado && (
              <div
                className="alert alert-success text-center"
                role="alert"
                aria-live="assertive"
              >
                <strong>✅ ¡Mensaje enviado!</strong> Nos pondremos en contacto contigo pronto.
                <button
                  type="button"
                  className="btn btn-sm btn-outline-success ms-3"
                  onClick={() => setEnviado(false)}
                >
                  Enviar otro
                </button>
              </div>
            )}

            {/* ── Formulario ── */}
            {!enviado && (
              <form
                onSubmit={handleSubmit} // EVENTO 6
                noValidate
                aria-label="Formulario de contacto municipal"
                className="bg-white p-4 rounded-3 shadow-sm"
              >
                {/* Campo Nombre */}
                <div className="mb-3">
                  <label htmlFor="nombre" className="form-label fw-semibold">
                    Nombre completo <span className="text-danger" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    className={getInputClass("nombre")}
                    value={camposFormulario.nombre}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Ej: María González"
                    aria-required="true"
                    aria-describedby="nombre-error nombre-valido"
                    autoComplete="name"
                  />
                  {/* Mensajes en tiempo real */}
                  {camposTocados.nombre && errores.nombre && (
                    <div id="nombre-error" className="invalid-feedback" role="alert">
                      ⚠️ {errores.nombre}
                    </div>
                  )}
                  {camposTocados.nombre && !errores.nombre && (
                    <div id="nombre-valido" className="valid-feedback">
                      ✓ Nombre válido
                    </div>
                  )}
                </div>

                {/* Campo Correo Electrónico */}
                <div className="mb-3">
                  <label htmlFor="correo" className="form-label fw-semibold">
                    Correo electrónico <span className="text-danger" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="email"
                    id="correo"
                    name="correo"
                    className={getInputClass("correo")}
                    value={camposFormulario.correo}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Ej: maria@correo.cl"
                    aria-required="true"
                    aria-describedby="correo-error correo-valido"
                    autoComplete="email"
                  />
                  {camposTocados.correo && errores.correo && (
                    <div id="correo-error" className="invalid-feedback" role="alert">
                      ⚠️ {errores.correo}
                    </div>
                  )}
                  {camposTocados.correo && !errores.correo && (
                    <div id="correo-valido" className="valid-feedback">
                      ✓ Correo válido
                    </div>
                  )}
                </div>

                {/* Campo Mensaje */}
                <div className="mb-4">
                  <label htmlFor="mensaje" className="form-label fw-semibold">
                    Mensaje <span className="text-danger" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    className={getInputClass("mensaje")}
                    value={camposFormulario.mensaje}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    rows={5}
                    placeholder="Escribe tu consulta o solicitud aquí..."
                    aria-required="true"
                    aria-describedby="mensaje-error mensaje-valido mensaje-contador"
                  />
                  {/* Contador de caracteres */}
                  <small
                    id="mensaje-contador"
                    className={`text-muted ${
                      camposFormulario.mensaje.length < 10 ? "text-danger" : "text-success"
                    }`}
                  >
                    {camposFormulario.mensaje.length} caracteres
                    {camposFormulario.mensaje.length < 10 ? " (mínimo 10)" : " ✓"}
                  </small>
                  {camposTocados.mensaje && errores.mensaje && (
                    <div id="mensaje-error" className="invalid-feedback d-block" role="alert">
                      ⚠️ {errores.mensaje}
                    </div>
                  )}
                  {camposTocados.mensaje && !errores.mensaje && (
                    <div id="mensaje-valido" className="valid-feedback d-block">
                      ✓ Mensaje válido
                    </div>
                  )}
                </div>

                {/* Botón de envío */}
                <button
                  type="submit"
                  className="btn btn-primary w-100 fw-bold py-2"
                  disabled={enviando}
                  aria-busy={enviando}
                >
                  {enviando ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                        aria-hidden="true"
                      />
                      Enviando...
                    </>
                  ) : (
                    "📨 Enviar mensaje"
                  )}
                </button>

                <p className="text-muted small text-center mt-3 mb-0">
                  <span aria-hidden="true">*</span> Todos los campos son obligatorios.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactForm;
