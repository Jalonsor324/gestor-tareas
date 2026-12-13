const REGEX_ETIQUETA = /^[a-zñáéíóú0-9-]{2,15}$/;
export const contarPendientes = (tareas) => {
  return tareas.filter((tarea) => !tarea.completada).length;
}

export const contarCompletadas = (tareas) => {
  return tareas.filter((tarea) => tarea.completada).length;
}

export const borrarCompletadas = (tareas) => {
  return tareas.filter((tarea) => !tarea.completada);
}

export function agregarTarea(tareas, texto, etiqueta = "general") {
  const nuevaTarea = {
    id: Date.now(),
    texto,
    completada: false,
    etiqueta,
  };
  return [...tareas, nuevaTarea];
}

export function toggleTarea(tareas, id) {
  return tareas.map((tarea) =>
    tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
  );
}

export function borrarTarea(tareas, id) {
  return tareas.filter((tarea) => tarea.id !== id);
}

export function obtenerEtiquetas(tareas) {
    return [...new Set(tareas.map((tarea) => tarea.etiqueta))].sort((a,b) => a.localeCompare(b))
    
}

export function validarNuevaTarea(texto, etiqueta, tareas) {
  const textoLimpio = texto.trim().toLowerCase();
  const etiquetaIngresada = etiqueta.trim().toLowerCase();
  const etiquetaLimpia = etiquetaIngresada || "general";

  const errores = { texto: "", existe: "", etiqueta: "" };

  /*
    Sintoma: al dejar la etiqueta vacia no se podia anadir la tarea.
    Linea del fallo: la linea 51 comprobaba !REGEX_ETIQUETA.test(etiquetaIngresada).
    Al introducir temporalmente etiquetaLimpia en esa linea, comprobaba "general" directamente y rechazaba el vacio antes de asignarle la etiqueta por defecto.
  */
  if (etiquetaIngresada && !REGEX_ETIQUETA.test(etiquetaIngresada)) {
    errores.etiqueta =
      "La etiqueta debe tener de 2 a 15 caracteres: solo letras, números o guiones, sin espacios";
  }

  if (!textoLimpio) {
    errores.texto = "Escribe una tarea antes de añadir";
  }

  if (textoLimpio.length < 3 && textoLimpio.length > 0){
    errores.texto = "La tarea debe tener al menos 3 caracteres";
  }

  const existeTarea = tareas.some(
    (tarea) => tarea.texto.trim().toLowerCase() === textoLimpio
  );

  if (existeTarea) {
    errores.existe = "Esa tarea ya está en la lista";
  }

  return {
    esValido:
      errores.texto === "" &&
      errores.existe === "" &&
      errores.etiqueta === "",
    errores,
    datos : {
      texto : textoLimpio,
      etiqueta : etiquetaLimpia,
    }
  };  
}