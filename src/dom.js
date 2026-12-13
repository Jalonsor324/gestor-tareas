
import { estado, filtrarTareas } from "./estado.js";
import { contarCompletadas, contarPendientes, obtenerEtiquetas } from "./tareas.js";

const btonLimpiar = document.querySelector("#btn-limpiar");
const btonVaciar = document.querySelector("#btn-vaciar");

export const render = () => {
  const lista = document.querySelector("#lista");
  const resumen = document.querySelector("#resumen");
  const selectFiltroEtiqueta = document.querySelector("#filtro-etiqueta");
  const etiquetas = obtenerEtiquetas(estado.tareas);

  selectFiltroEtiqueta.replaceChildren();
  const option = document.createElement("option");
  option.value = "todas";
  option.textContent = "todas";
  selectFiltroEtiqueta.append(option);
  for (const etiqueta of etiquetas) {
    const option = document.createElement("option");
    option.value = etiqueta;
    option.textContent = etiqueta;
    selectFiltroEtiqueta.append(option);
  }
  selectFiltroEtiqueta.value = estado.filtroEtiquetas;

  const visibles = filtrarTareas(estado.tareas, {
    busqueda: estado.busqueda,
    filtro:estado.filtro,
    pendientesPrimero: estado.pendientesPrimero,
    filtroEtiqueta: estado.filtroEtiquetas,
  })

  lista.replaceChildren();

  if (estado.tareas.length === 0) {
    const li = document.createElement("li");
    li.classList.add("vacio");
    li.textContent = "No hay tareas todavía";
    lista.append(li);
  } else if (visibles.length === 0) {
    const li = document.createElement("li");
    li.classList.add("vacio");
    li.textContent = "Ninguna tarea coincide con los filtros";
    lista.append(li);
  }

  for (const tarea of visibles) {
    const li = document.createElement("li");
    li.dataset.id = String(tarea.id); // Genera data-id="..." en el elemento

    if (tarea.completada) {
      li.classList.add("completada");
    }

    const span = document.createElement("span");
    span.textContent = tarea.texto;

    const btnToggle = document.createElement("button");
    btnToggle.textContent = tarea.completada ? "Desmarcar" : "Completar";
    btnToggle.dataset.accion = "toggle"; // Genera data-accion="toggle"

    const btnBorrar = document.createElement("button");
    btnBorrar.textContent = "✕";
    btnBorrar.dataset.accion = "borrar"; // Genera data-accion="borrar"

    const spanetiqueta = document.createElement("span");
    spanetiqueta.textContent = tarea.etiqueta;
    spanetiqueta.classList.add("etiqueta");

    li.append(span,spanetiqueta, btnToggle, btnBorrar);
    lista.append(li);
  }

  btonLimpiar.disabled = contarCompletadas(visibles) === 0;
  btonVaciar.disabled = estado.tareas.length === 0;
  resumen.textContent = `Mostrando ${visibles.length} de ${estado.tareas.length}`;
};
