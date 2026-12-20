const input = document.getElementById("texto");
const botao = document.getElementById("botao");
const lista = document.getElementById("lista");

// Carrega as tarefas salvas no aparelho
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function salvar() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function mostrar() {
  lista.innerHTML = "";
  tarefas.forEach((tarefa, i) => {
    const li = document.createElement("li");
    if (tarefa.feita) li.classList.add("feita");

    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = tarefa.feita;
    check.onchange = () => {
      tarefas[i].feita = check.checked;
      salvar();
      mostrar();
    };

    const texto = document.createElement("span");
    texto.textContent = tarefa.texto;

    const apagar = document.createElement("button");
    apagar.textContent = "X";
    apagar.onclick = () => {
      tarefas.splice(i, 1);
      salvar();
      mostrar();
    };

    li.append(check, texto, apagar);
    lista.appendChild(li);
  });
}

function adicionar() {
  const valor = input.value.trim();
  if (!valor) return;
  tarefas.push({ texto: valor, feita: false });
  input.value = "";
  salvar();
  mostrar();
}

botao.onclick = adicionar;
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") adicionar();
});

mostrar();

// Registra o service worker (permite funcionar offline)
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}