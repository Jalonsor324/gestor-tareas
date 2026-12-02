export const contarPendientes = (tareas) => {
  return tareas.filter((tarea) => !tarea.completada).length;
}

export const contarCompletadas = (tareas) => {
  return tareas.filter((tarea) => tarea.completada).length;
}

export const borrarCompletadas = (tareas) => {
  return tareas.filter((tarea) => !tarea.completada);
}