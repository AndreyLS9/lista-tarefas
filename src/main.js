import "./style.css";
import {
  adicionarTarefa,
  alternarTarefa,
  removerTarefa,
  contarPendentes,
} from "./tarefas.js";

let tarefas = JSON.parse(localStorage.getItem("tarefas") ?? "[]");

const form = document.getElementById("form");
const input = document.getElementById("input");
const lista = document.getElementById("lista");
const contador = document.getElementById("contador");

function atualizar(novasTarefas) {
  tarefas = novasTarefas;
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
  render();
}

function render() {
  lista.innerHTML = "";
  tarefas.forEach((t) => {
    const li = document.createElement("li");
    if (t.concluida) li.classList.add("concluida");

    const texto = document.createElement("span");
    texto.textContent = t.titulo;
    texto.addEventListener("click", () => atualizar(alternarTarefa(tarefas, t.id)));

    const botao = document.createElement("button");
    botao.textContent = "Remover";
    botao.addEventListener("click", () => atualizar(removerTarefa(tarefas, t.id)));

    li.append(texto, botao);
    lista.append(li);
  });
  contador.textContent = `${contarPendentes(tarefas)} tarefa(s) pendente(s)`;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  atualizar(adicionarTarefa(tarefas, input.value));
  input.value = "";
});

render();