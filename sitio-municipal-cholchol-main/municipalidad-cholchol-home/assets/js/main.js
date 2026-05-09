// =========================
// CE1 y CE3: Eventos e interacción dinámica
// =========================

// Botones "Ver más" en noticias
document.querySelectorAll('.btn-ver-mas').forEach((boton) => {
  boton.addEventListener('click', () => {
    const expanded = boton.getAttribute('aria-expanded') === 'true';
    const cardBody = boton.closest('.card-body');

    let detalle = cardBody.querySelector('.detalle-noticia');

    if (!detalle) {
      detalle = document.createElement('div');
      detalle.className = 'detalle-noticia alert alert-info mt-3';
      detalle.textContent =
        'Información adicional de la noticia municipal, agregada dinámicamente mediante JavaScript.';
      cardBody.appendChild(detalle);
    } else {
      detalle.remove();
    }

    boton.textContent = expanded ? 'Ver más' : 'Ver menos';
    boton.setAttribute('aria-expanded', String(!expanded));
  });
});

// Hover en tarjetas
document.querySelectorAll('.card').forEach((card) => {
  card.addEventListener('mouseover', () => {
    card.classList.add('shadow-lg');
  });

  card.addEventListener('mouseout', () => {
    card.classList.remove('shadow-lg');
  });
});

// Cambiar título del banner según la hora
const tituloBanner = document.querySelector('.hero-overlay h1');

if (tituloBanner) {
  const hora = new Date().getHours();

  if (hora < 12) {
    tituloBanner.textContent = 'Buenos días, Cholchol';
  } else if (hora < 18) {
    tituloBanner.textContent = 'Buenas tardes, Cholchol';
  } else {
    tituloBanner.textContent = 'Buenas noches, Cholchol';
  }
}

// Agregar noticia dinámica
const noticiasContainer = document.querySelector('#noticias .row');

if (noticiasContainer) {
  const botonAgregar = document.createElement('button');
  botonAgregar.textContent = 'Agregar noticia dinámica';
  botonAgregar.className = 'btn btn-outline-primary mt-4';

  noticiasContainer.parentElement.appendChild(botonAgregar);

  botonAgregar.addEventListener('click', () => {
    const nuevaNoticia = document.createElement('article');
    nuevaNoticia.className = 'col-md-6 col-lg-4';

    nuevaNoticia.innerHTML = `
      <div class="card h-100">
        <img src="assets/img/servicio-municipales.png" class="card-img-top" alt="Nueva noticia municipal">
        <div class="card-body">
          <h3 class="h5 card-title">Nueva noticia municipal</h3>
          <p class="card-text">
            Esta noticia fue agregada dinámicamente mediante manipulación del DOM.
          </p>
        </div>
      </div>
    `;

    noticiasContainer.appendChild(nuevaNoticia);
  });
}

// Evento scroll
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');

  if (window.scrollY > 80) {
    header.classList.add('shadow-sm');
  } else {
    header.classList.remove('shadow-sm');
  }
});

// =========================
// CE2: Validaciones del formulario
// =========================

const formulario = document.querySelector('form');
const estadoFormulario = document.getElementById('estadoFormulario');
const nombre = document.getElementById('nombre');
const correo = document.getElementById('correo');
const mensaje = document.getElementById('mensaje');

function validarNombre() {
  if (nombre.value.trim().length < 3) {
    nombre.classList.add('is-invalid');
    nombre.classList.remove('is-valid');
    return false;
  }

  nombre.classList.remove('is-invalid');
  nombre.classList.add('is-valid');
  return true;
}

function validarCorreo() {
  const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!regexCorreo.test(correo.value.trim())) {
    correo.classList.add('is-invalid');
    correo.classList.remove('is-valid');
    return false;
  }

  correo.classList.remove('is-invalid');
  correo.classList.add('is-valid');
  return true;
}

function validarMensaje() {
  if (mensaje.value.trim().length < 10) {
    mensaje.classList.add('is-invalid');
    mensaje.classList.remove('is-valid');
    return false;
  }

  mensaje.classList.remove('is-invalid');
  mensaje.classList.add('is-valid');
  return true;
}

if (formulario) {
  nombre.addEventListener('input', validarNombre);
  correo.addEventListener('input', validarCorreo);
  mensaje.addEventListener('input', validarMensaje);

  formulario.addEventListener('submit', (event) => {
    event.preventDefault();

    const formularioValido =
      validarNombre() && validarCorreo() && validarMensaje();

    if (formularioValido) {
      estadoFormulario.textContent = '✅ Mensaje enviado con éxito.';
      estadoFormulario.className = 'alert alert-success mt-3';

      formulario.reset();

      document.querySelectorAll('.is-valid').forEach((campo) => {
        campo.classList.remove('is-valid');
      });
    } else {
      estadoFormulario.textContent =
        '❌ Por favor, corrige los campos antes de enviar.';
      estadoFormulario.className = 'alert alert-danger mt-3';
    }
  });

  formulario.addEventListener('reset', () => {
    estadoFormulario.textContent = '';

    document.querySelectorAll('.is-valid, .is-invalid').forEach((campo) => {
      campo.classList.remove('is-valid', 'is-invalid');
    });
  });
}