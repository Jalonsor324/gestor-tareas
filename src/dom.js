import { estado } from "./estado.js";
import { contarCompletadas } from "./tareas.js";

const btonLimpiar = document.querySelector("#btn-limpiar");
export const render = () => {
    document.querySelector("#lista").replaceChildren();
    for(const tarea of estado.tareas){
        const li = document.createElement("li")
        li.textContent = tarea.texto
        if(tarea.completada){
            li.classList.add("completada");
        }
        document.querySelector("#lista").append(li);
    }
    btonLimpiar.disabled = contarCompletadas(estado.tareas) === 0;
}