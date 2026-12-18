/* ============================================
   Feria Sabores y Manos - Lima
   JavaScript único para ambas páginas
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  iniciarMenuHamburguesa();
  iniciarFormularioInscripcion();
});

/* --------------------------------------------
   1. Menú hamburguesa (funciona en ambas páginas)
   -------------------------------------------- */
function iniciarMenuHamburguesa() {
  const boton = document.getElementById('hamburguesa');
  const nav = document.getElementById('nav-principal');

  if (!boton || !nav) return;

  boton.addEventListener('click', () => {
    const estaAbierto = nav.classList.toggle('abierto');
    boton.classList.toggle('activo', estaAbierto);
    boton.setAttribute('aria-expanded', String(estaAbierto));
    boton.setAttribute(
      'aria-label',
      estaAbierto ? 'Cerrar menú' : 'Abrir menú'
    );
  });

  // Cerrar el menú al hacer clic en un enlace (útil en móvil)
  const enlaces = nav.querySelectorAll('.nav__enlace');
  enlaces.forEach((enlace) => {
    enlace.addEventListener('click', () => {
      nav.classList.remove('abierto');
      boton.classList.remove('activo');
      boton.setAttribute('aria-expanded', 'false');
      boton.setAttribute('aria-label', 'Abrir menú');
    });
  });

  // Cerrar el menú si se redimensiona a escritorio
  window.addEventListener('resize', () => {
    if (window.innerWidth > 760 && nav.classList.contains('abierto')) {
      nav.classList.remove('abierto');
      boton.classList.remove('activo');
      boton.setAttribute('aria-expanded', 'false');
    }
  });
}

/* --------------------------------------------
   2. Formulario de inscripción
   -------------------------------------------- */
function iniciarFormularioInscripcion() {
  const formulario = document.getElementById('formulario-inscripcion');
  const mensaje = document.getElementById('mensaje-confirmacion');

  if (!formulario || !mensaje) return;

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    // Validación nativa HTML5
    if (!formulario.checkValidity()) {
      formulario.reportValidity();
      return;
    }

    const nombre = formulario.nombre.value.trim();
    const correo = formulario.correo.value.trim();
    const actividad = formulario.actividad.value;

    mensaje.textContent =
      `¡Gracias, ${nombre}! Tu inscripción para "${actividad}" fue registrada. ` +
      `Enviaremos la confirmación a ${correo}.`;

    mensaje.classList.remove('error');
    mensaje.classList.add('exito', 'visible');

    // Reiniciar el formulario (sin guardar datos)
    formulario.reset();

    // Ocultar el mensaje tras unos segundos
    setTimeout(() => {
      mensaje.classList.remove('visible');
    }, 8000);
  });
}