import "./style.css";
import { estado } from "./estado.js";
import { borrarCompletadas, contarPendientes, contarCompletadas, agregarTarea, toggleTarea, borrarTarea, validarNuevaTarea, obtenerEtiquetas } from "./tareas.js";
import { render } from "./dom.js";
import { guardarTareas, guardarTema, cargarTema, guardarPreferencias } from "./storage.js";

console.table(estado.tareas);

const titulo = document.querySelector("h1");
titulo.textContent = "Gestor de tareas";
titulo.classList.add("titulo");

const resumen = document.querySelector("#resumen");
const pendientes = contarPendientes(estado.tareas);
const completadas = contarCompletadas(estado.tareas);
resumen.textContent = `${completadas} completadas * ${pendientes} pendientes`;
const selectFiltro = document.querySelector("#filtro-estado");
const chkPendientesPrimero = document.querySelector("#pendientesPrimero");

selectFiltro.value = estado.filtro;
chkPendientesPrimero.checked = estado.pendientesPrimero;

function actualizarFiltros(cambios) {
  Object.assign(estado, cambios);

  guardarPreferencias({
    filtro: estado.filtro,
    pendientesPrimero: estado.pendientesPrimero,
  });
  render();
}


render();

const btnTema = document.querySelector("#btn-tema");

const aplicarTema = (esOscuro) => {
  document.body.classList.toggle("oscuro", esOscuro);
  btnTema.textContent = esOscuro ? "☀️ Modo claro" : "🌙 Modo oscuro";
};

const temaGuardado = cargarTema();
aplicarTema(temaGuardado === "oscuro");

btnTema.addEventListener("click", () => {
  const esOscuro = !document.body.classList.contains("oscuro");
  aplicarTema(esOscuro);
  const temaActual = esOscuro ? "oscuro" : "claro";
  guardarTema(temaActual);
});

document.addEventListener("keydown", (tecla) => {
  if (tecla.key === "Escape") {
    aplicarTema(false);
    guardarTema("claro");
  }
});

const formulario = document.querySelector("#form-tarea");
const input = document.querySelector("#input-tarea");
const inputEtiqueta = document.querySelector("#input-etiqueta");
const errorTarea = document.querySelector("#error-tarea");
const errorEtiqueta = document.querySelector("#error-etiqueta")

function mostrarError(inputCampo, parrafoError, mensaje) {
  parrafoError.textContent = mensaje;
  inputCampo.classList.toggle("invalido", Boolean(mensaje));
}

input.addEventListener("input", () => {
  mostrarError(input, errorTarea, "");
});

inputEtiqueta.addEventListener("input", () => {
  mostrarError(inputEtiqueta, errorEtiqueta, "");
});

formulario.addEventListener("submit", (e) => {
  e.preventDefault();

  const resultado = validarNuevaTarea(
    input.value,
    inputEtiqueta.value,
    estado.tareas
  );

  const mensajeTarea = [
    resultado.errores.texto,
    resultado.errores.existe,
  ]
    .filter(Boolean)
    .join(" ");
  mostrarError(input, errorTarea, mensajeTarea);
  mostrarError(inputEtiqueta, errorEtiqueta, resultado.errores.etiqueta);

  if (!resultado.esValido) {
    (mensajeTarea ? input : inputEtiqueta).focus();
    return;
  }

  actualizarTareas(
    agregarTarea(
      estado.tareas,
      resultado.datos.texto,
      resultado.datos.etiqueta
    )
  );
  input.value = "";
  inputEtiqueta.value = "";
  input.focus();
});

const btonLimpiar = document.querySelector("#btn-limpiar");

btonLimpiar.addEventListener("click", (e) => {
    actualizarTareas(borrarCompletadas(estado.tareas));
})

const btonVaciar = document.querySelector("#btn-vaciar");

btonVaciar.addEventListener("click", () => {
  if (confirm("¿Seguro que quieres borrar todas las tareas?")) {
    actualizarTareas([]);
  }
});

const lista = document.querySelector("#lista");

lista.addEventListener("click", (e) => {
  // 1. ¿El elemento pulsado (e.target) es o está dentro de un botón con data-accion?
  const boton = e.target.closest("button[data-accion]");
  if (!boton) return; // Clic en el texto o fuera de los botones: ignoramos

  // 2. Subimos al <li> más cercano para leer su dataset.id:
  const li = boton.closest("li");
  const id = Number(li.dataset.id); // ⚠️ ¡Convertimos siempre a Number!
  const accion = boton.dataset.accion;

  if (accion === "toggle") {
    actualizarTareas(toggleTarea(estado.tareas, id));
  } else if (accion === "borrar") {
    actualizarTareas(borrarTarea(estado.tareas, id));
  }
});

const busqueda = document.querySelector("#busqueda");

busqueda.addEventListener("input", (e) => {
  actualizarFiltros({ busqueda: e.target.value });
});


selectFiltro.addEventListener("change", (e) => {
  /*
    Sintoma: al cambiar de Pendientes a Todas desaparecian tareas definitivamente.
    Linea del fallo 1: la linea 156 era estado.filtro = e.target.value.
    Linea del fallo 2: la linea 157 era estado.tareas = filtrarTareas(estado.tareas, { filtro: estado.filtro }).
    Esta reemplazaba la lista completa por solo el resultado filtrado.
  */
  actualizarFiltros({ filtro: e.target.value });
});


const selectFiltroEtiqueta = document.querySelector("#filtro-etiqueta");

selectFiltroEtiqueta.addEventListener("change", (e) => {
  actualizarFiltros({ filtroEtiquetas: e.target.value });
});

chkPendientesPrimero.addEventListener("change", (e) => {
  /*
    Sintoma: marcar o desmarcar "Pendientes primero" no mantenia el estado esperado.
    Linea del fallo: la linea 169 era estado.pendientesPrimero = e.target.value.
    e.target.value devolvia "on" en vez del valor booleano del checkbox.
  */
  actualizarFiltros({ pendientesPrimero: e.target.checked });
});

const btonLimpiarFiltros = document.querySelector('#btn-reset-filtros');

btonLimpiarFiltros.addEventListener("click",(e) => {
  busqueda.value = "";
  selectFiltroEtiqueta.value = "todas";
  chkPendientesPrimero.checked = false;

  actualizarFiltros({
    filtro: "todas",
    busqueda: "",
    pendientesPrimero: false,
    filtroEtiquetas: "todas",
  });
  selectFiltro.value = "todas";
})

function actualizarTareas(nuevasTareas) {
  estado.tareas = nuevasTareas;
  const etiquetas = obtenerEtiquetas(estado.tareas);

  if (
    estado.filtroEtiquetas !== "todas" &&
    !etiquetas.includes(estado.filtroEtiquetas)
  ) {
    estado.filtroEtiquetas = "todas";
  }

  guardarTareas(estado.tareas);
  render();
}