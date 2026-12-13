import { cargarTareas, cargarPreferencias } from "./storage.js";
const tareasIniciales = [
    { id: 1, texto: "Instalar Node y Vite", completada: true, etiqueta: "general"},
    { id: 2, texto: "Crear el proyecto gestor-tareas", completada: false,  etiqueta: "general" },
    { id: 3, texto: "Crear el repositorio en GitHub", completada: false,  etiqueta: "general" },
    { id: 4, texto: "Subir el proyecto a GitHub", completada: false,  etiqueta: "despliegue" },
    { id: 5, texto: "Corregir el proyecto", completada: false,  etiqueta: "mantenimiento"}
];

const preferencias = cargarPreferencias();

export const estado = {
  tareas: [...cargarTareas(tareasIniciales)],

  busqueda: "",

  pendientesPrimero: preferencias.pendientesPrimero,

  filtro: preferencias.filtro,

  filtroEtiquetas: "todas",
};

export const filtrarTareas = (tareas, opciones = {}) => {
  const { busqueda = "", filtro = "todas", pendientesPrimero = false, filtroEtiqueta = "todas"} = opciones;
  const termino = busqueda.trim().toLowerCase();
  let resultado = tareas;

  if (termino) {
    resultado = resultado.filter((tarea) =>
    tarea.texto.toLowerCase().includes(termino)
  );
  }

  if (filtro === "pendientes") {
    resultado = resultado.filter((tarea) => !tarea.completada);
  } else if (filtro === "completadas") {
    resultado = resultado.filter((tarea) => tarea.completada);
  }

  if (filtroEtiqueta !== "todas") {
    resultado = resultado.filter((tarea) => tarea.etiqueta === filtroEtiqueta);
  }

  if (pendientesPrimero) {
    return [...resultado].sort(
      (a, b) => Number(a.completada) - Number(b.completada)
    );
  }

  return resultado;
}

