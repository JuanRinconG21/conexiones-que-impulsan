// ==================== VARIABLES GLOBALES ====================
const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector(".nav");
const registroForm = document.getElementById("registroForm");
const submitBtn = document.querySelector(".btn-submit");
const modal = document.getElementById("successModal");
const modalClose = document.querySelector(".modal-close");
const btnDescargar = document.getElementById("btnDescargar");
let registroData = {};

// ==================== NAVEGACIÓN MÓVIL ====================
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  nav.classList.toggle("active");
  const expanded = hamburger.getAttribute("aria-expanded") === "true" || false;
  hamburger.setAttribute("aria-expanded", !expanded);
});

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    nav.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
  });
});

// ==================== SMOOTH SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ==================== HEADER SCROLL EFFECT ====================
let lastScroll = 0;
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header");
  const currentScroll = window.pageYOffset;

  if (currentScroll > 100) {
    header.style.boxShadow = "0 4px 30px rgba(0, 0, 0, 0.15)";
  } else {
    header.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.08)";
  }

  lastScroll = currentScroll;
});

// ==================== FAQ ACCORDION ====================
document.querySelectorAll(".faq-question").forEach((question) => {
  question.addEventListener("click", () => {
    const faqItem = question.parentElement;
    const wasActive = faqItem.classList.contains("active");

    // Cerrar todos los items
    document.querySelectorAll(".faq-item").forEach((item) => {
      item.classList.remove("active");
    });

    // Abrir el clickeado si no estaba activo
    if (!wasActive) {
      faqItem.classList.add("active");
    }
  });
});

// ==================== VALIDACIÓN DE FORMULARIO ====================
const formInputs = registroForm.querySelectorAll(
  "input[required], select[required]"
);

function validateField(field) {
  const formGroup = field.closest(".form-group");

  if (!field.validity.valid || field.value.trim() === "") {
    formGroup.classList.add("error");
    return false;
  } else {
    formGroup.classList.remove("error");
    return true;
  }
}

function checkFormValidity() {
  let isValid = true;

  formInputs.forEach((input) => {
    if (!validateField(input)) {
      isValid = false;
    }
  });

  submitBtn.disabled = !isValid;
}

// Validar en tiempo real
formInputs.forEach((input) => {
  input.addEventListener("blur", () => validateField(input));
  input.addEventListener("input", checkFormValidity);
});

// ==================== ENVÍO DE FORMULARIO ====================
registroForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Validar todos los campos
  let isValid = true;
  formInputs.forEach((input) => {
    if (!validateField(input)) {
      isValid = false;
    }
  });

  if (!isValid) return;

  // Capturar datos del formulario
  const formData = new FormData(registroForm);
  registroData = {
    nombre: formData.get("nombre"),
    email: formData.get("email"),
    telefono: formData.get("telefono") || "No proporcionado",
    empresa: formData.get("empresa") || "No especificada",
    cargo: formData.get("cargo") || "No especificado",
    sector: formData.get("sector"),
    tipoEntrada: formData.get("tipoEntrada"),
    speedNetworking: formData.get("speedNetworking") ? "Sí" : "No",
    timestamp: new Date().toISOString(),
    utmSource: window.location.search || "directo",
  };

  // Guardar en localStorage
  try {
    let registros = JSON.parse(localStorage.getItem("registrosEvento")) || [];
    registros.push(registroData);
    localStorage.setItem("registrosEvento", JSON.stringify(registros));

    // Mostrar modal de éxito
    mostrarModalExito();

    // Resetear formulario
    registroForm.reset();
    submitBtn.disabled = true;
  } catch (error) {
    console.error("Error al guardar registro:", error);
    alert(
      "Hubo un error al guardar tu registro. Por favor intenta nuevamente."
    );
  }
});

// ==================== MODAL DE ÉXITO ====================
function mostrarModalExito() {
  // Llenar resumen
  const resumen = document.getElementById("resumenRegistro");
  const tipoEntradaMap = {
    general: "General - $210.000",
    estudiante: "Estudiante - $150.000",
    vip: "VIP - $350.000",
  };

  resumen.innerHTML = `
                <div class="resumen-item">
                    <span class="resumen-label">Nombre:</span>
                    <span>${registroData.nombre}</span>
                </div>
                <div class="resumen-item">
                    <span class="resumen-label">Email:</span>
                    <span>${registroData.email}</span>
                </div>
                <div class="resumen-item">
                    <span class="resumen-label">Empresa:</span>
                    <span>${registroData.empresa}</span>
                </div>
                <div class="resumen-item">
                    <span class="resumen-label">Sector:</span>
                    <span>${registroData.sector}</span>
                </div>
                <div class="resumen-item">
                    <span class="resumen-label">Tipo de Entrada:</span>
                    <span>${tipoEntradaMap[registroData.tipoEntrada]}</span>
                </div>
                <div class="resumen-item">
                    <span class="resumen-label">Speed Networking:</span>
                    <span>${registroData.speedNetworking}</span>
                </div>
                <div class="resumen-item">
                    <span class="resumen-label">Fecha de registro:</span>
                    <span>${new Date(registroData.timestamp).toLocaleString(
                      "es-CO"
                    )}</span>
                </div>
            `;

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

// Cerrar modal
modalClose.addEventListener("click", () => {
  modal.classList.remove("active");
  document.body.style.overflow = "";
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
});

// ==================== DESCARGA DE COMPROBANTE ====================
btnDescargar.addEventListener("click", () => {
  const tipoEntradaMap = {
    general: "General - $210.000",
    estudiante: "Estudiante - $150.000",
    vip: "VIP - $350.000",
  };

  // Crear contenido del comprobante
  const comprobante = `
=====================================
COMPROBANTE DE PRE-REGISTRO
CONEXIONES QUE IMPULSAN
=====================================

Evento de Networking - Bancolombia

-------------------------------------
DATOS DEL PARTICIPANTE
-------------------------------------
Nombre: ${registroData.nombre}
Email: ${registroData.email}
Teléfono: ${registroData.telefono}
Empresa: ${registroData.empresa}
Cargo: ${registroData.cargo}
Sector: ${registroData.sector}

-------------------------------------
DETALLES DE LA ENTRADA
-------------------------------------
Tipo de Entrada: ${tipoEntradaMap[registroData.tipoEntrada]}
Speed Networking: ${registroData.speedNetworking}

-------------------------------------
INFORMACIÓN DEL REGISTRO
-------------------------------------
Fecha de registro: ${new Date(registroData.timestamp).toLocaleString("es-CO")}
ID de registro: ${registroData.timestamp.replace(/[:.]/g, "")}
Origen: ${registroData.utmSource}

-------------------------------------
IMPORTANTE
-------------------------------------
Este es un comprobante de pre-registro.
Recibirás la confirmación final y detalles
del evento por correo electrónico.

Para cualquier consulta:
📧 conexiones@bancolombia.com.co
📱 +57 604 360 4545

-------------------------------------
¡Nos vemos en el evento!
-------------------------------------

"Como a ti, nos guía la razón 
pero nos mueve el corazón"

© 2025 Bancolombia
            `;

  // Crear y descargar archivo
  const blob = new Blob([comprobante], {
    type: "text/plain;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `comprobante-conexiones-${registroData.nombre
    .replace(/\s+/g, "-")
    .toLowerCase()}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  // También guardar como JSON (opcional, para testing)
  const jsonBlob = new Blob([JSON.stringify(registroData, null, 2)], {
    type: "application/json",
  });
  const jsonUrl = URL.createObjectURL(jsonBlob);
  const jsonLink = document.createElement("a");
  jsonLink.href = jsonUrl;
  jsonLink.download = `registro-${registroData.timestamp.replace(
    /[:.]/g,
    ""
  )}.json`;
  // No auto-descargar el JSON, solo el .txt
});

// ==================== CONTADOR DE CUPOS (SIMULADO) ====================
function animarContador() {
  const counterFill = document.querySelector(".counter-fill");
  let width = 0;
  const targetWidth = 0; // 0% ocupado

  const interval = setInterval(() => {
    if (width >= targetWidth) {
      clearInterval(interval);
    } else {
      width++;
      counterFill.style.width = width + "%";
      counterFill.textContent = width + "%";
    }
  }, 20);
}

// Activar animación cuando el elemento sea visible
const observerOptions = {
  threshold: 0.5,
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animarContador();
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

const cuposCounter = document.querySelector(".cupos-counter");
if (cuposCounter) {
  observer.observe(cuposCounter);
}

// ==================== CAPTURAR UTM PARAMETERS ====================
window.addEventListener("DOMContentLoaded", () => {
  const urlParams = new URLSearchParams(window.location.search);
  const utmSource =
    urlParams.get("utm_source") ||
    urlParams.get("source") ||
    document.referrer ||
    "directo";

  document.getElementById("utmSource").value = utmSource;
  document.getElementById("timestamp").value = new Date().toISOString();
});

// ==================== ANIMACIONES DE ENTRADA ====================
const animateOnScroll = () => {
  const elements = document.querySelectorAll(
    ".objective-item, .audience-card, .activity-card"
  );

  elements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const elementBottom = element.getBoundingClientRect().bottom;

    if (elementTop < window.innerHeight && elementBottom > 0) {
      element.style.opacity = "1";
      element.style.transform = "translateY(0)";
    }
  });
};

// Preparar elementos para animación
document
  .querySelectorAll(".objective-item, .audience-card, .activity-card")
  .forEach((element) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  });

window.addEventListener("scroll", animateOnScroll);
window.addEventListener("load", animateOnScroll);

// ==================== CONSOLA INFO ====================
console.log(
  "%c🚀 CONEXIONES QUE IMPULSAN",
  "color: #008FD9; font-size: 20px; font-weight: bold;"
);
console.log(
  "%cEvento de Networking - Bancolombia",
  "color: #666; font-size: 14px;"
);
console.log(
  "%cTodos los registros se guardan localmente en localStorage",
  "color: #148C83; font-size: 12px;"
);
console.log(
  '%cPara ver los registros: localStorage.getItem("registrosEvento")',
  "color: #999; font-size: 11px;"
);
