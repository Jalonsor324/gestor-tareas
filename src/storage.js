const CLAVE = "lista_tareas_v1";

export function guardarTareas(tareas){
    localStorage.setItem(CLAVE, JSON.stringify(tareas))
}

/*
  Sintoma: al guardar tareas no se recuperaban al pulsar F5, si habia datos "[]" 
  aparecia la lista vacia o JSON roto podia detener la carga.
  Linea del fallo 1: la linea 8 usaba localStorage.getItem("gestor_tareas_v1"), una clave distinta de guardarTareas (linea 4).
  Linea del fallo 2: la linea 12 usaba JSON.parse(guardado) sin proteccion, por lo que un valor "[{roto" lanzaba una excepcion al pulsar F5.
*/
export function cargarTareas(tareasPorDefecto) {
  let guardado = localStorage.getItem(CLAVE);

  if (!guardado) {
    const guardadoAnterior = localStorage.getItem("gestor_tareas_v1");
    if (guardadoAnterior) {
      guardado = guardadoAnterior;
      localStorage.setItem(CLAVE, guardadoAnterior);
    }
  }

  if (!guardado) {
    return tareasPorDefecto;
  }

  try {
    const tareas = JSON.parse(guardado);
    return Array.isArray(tareas) ? tareas : tareasPorDefecto;
  } catch {
    return tareasPorDefecto;
  }
}

const CLAVE_TEMA = "gestor_tema_v1";

export function guardarTema(tema){
    localStorage.setItem(CLAVE_TEMA, tema);
}

export function cargarTema(){
    const texto = localStorage.getItem(CLAVE_TEMA);

    return texto === "oscuro" || texto === "claro" ? texto : "claro";
}

const CLAVE_PREF = "gestor_preferencias_v1";
export function guardarPreferencias(preferencias){
    localStorage.setItem(CLAVE_PREF, JSON.stringify(preferencias));
}

export function cargarPreferencias(){
    const texto = localStorage.getItem(CLAVE_PREF);
    const preferenciasPorDefecto = {
        filtro: "todas",
        pendientesPrimero: false,
    };

    if (texto === null) {
        return preferenciasPorDefecto;
    }

    try {
        const preferencias = JSON.parse(texto);

        if (preferencias === null || typeof preferencias !== "object" || Array.isArray(preferencias)) {
            return preferenciasPorDefecto;
        }

        const filtrosValidos = ["todas", "pendientes", "completadas"];

        return {
            filtro: filtrosValidos.includes(preferencias.filtro)
                ? preferencias.filtro
                : preferenciasPorDefecto.filtro,
            pendientesPrimero: typeof preferencias.pendientesPrimero === "boolean"
                ? preferencias.pendientesPrimero
                : preferenciasPorDefecto.pendientesPrimero,
        };
    } catch {
        return preferenciasPorDefecto;
    }
}

/*No se almacenan las busquedas ni los filtrados por tarea ya que son filtros que 
varian y podrian volverse invalidos al cambiar las tareas*/