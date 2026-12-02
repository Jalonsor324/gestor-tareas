import "./style.css";
import { estado } from "./estado.js";
import { borrarCompletadas, contarPendientes, contarCompletadas } from "./tareas.js";
import { render } from "./dom.js";

console.table(estado.tareas);

const titulo = document.querySelector("h1");
titulo.textContent += `Gestor de tareas`;
titulo.classList.add("titulo");

const resumen = document.querySelector("#resumen");
const pendientes = contarPendientes(estado.tareas);
const completadas = contarCompletadas(estado.tareas);
resumen.textContent = `${completadas} completadas * ${pendientes} pendientes`;

render();

const btnTema = document.querySelector("#btn-tema");

const cambiarTema = () => {
  document.body.classList.toggle("oscuro");

  if (document.body.classList.contains("oscuro")) {
    btnTema.textContent = "☀️ Modo claro";
  } else {
    btnTema.textContent = "🌙 Modo oscuro";
  }
};

btnTema.addEventListener("click", cambiarTema);
document.addEventListener("keydown", (tecla) => {
    if(tecla.key == "Escape"){
        document.body.classList.remove("oscuro");
        btnTema.textContent = "🌙 Modo oscuro";
    }
})

const formulario = document.querySelector("#form-tarea");
const input = document.querySelector("#input-tarea");
const error = document.querySelector("#error-form");

formulario.addEventListener("submit", (e) => {
  e.preventDefault();

  const texto = input.value.trim();

  if (!texto) {
    error.textContent = "Escribe una tarea antes de añadir.";
    input.focus();
    return;
  }

  let existe = false;

  for (const t of estado.tareas) {
    if (t.texto.toLowerCase() === texto.toLowerCase()) {
      existe = true;
      break;
    }
  }

  if (existe) {
    error.textContent = "Esa tarea ya está en la lista.";
    input.focus();
    return;
  }

  error.textContent = "";
  estadotareas.push({ texto: texto, completada: false });
  input.value = "";
  input.focus();
  render();
});

const btonLimpiar = document.querySelector("#btn-limpiar");

btonLimpiar.addEventListener("click", (e) => {
    estado.tareas = borrarCompletadas(estado.tareas);
    render();
})