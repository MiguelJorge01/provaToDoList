let tarefas = [];
let filtroAtual = "todas";

function adicionarTarefa() {
  const input = document.getElementById("entradaTarefa");
  const texto = input.value.trim();
  if (texto == false) return;

  tarefas.push({texto, concluida: false});
  input.value = "";
  atualizarLista();
}

function atualizarLista() {
  const lista = document.getElementById("listaTarefas");
  lista.innerHTML = "";

  const filtradas = tarefas.filter((tarefa) => {
    if (filtroAtual === "pendentes") return tarefa.concluida === false;
    if (filtroAtual === "concluidas") return tarefa.concluida === true;
    return true;
  });

  filtradas.forEach((tarefa, index) => {
    const li = document.createElement("li");
    li.className =
      "list-group-item justify-content align-items-center";

    const texto = document.createElement("span");
    texto.textContent = tarefa.texto;

    const botoes = document.createElement("div");

    const btnConcluir = document.createElement("button");
    btnConcluir.textContent = tarefa.concluida ? "Desfazer" : "Concluir";
    btnConcluir.onclick = () => {
      tarefa.concluida = !tarefa.concluida;
      atualizarLista();
    };

    const btnRemover = document.createElement("button");
    btnRemover.textContent = "Remover";
    btnRemover.onclick = () => {
      tarefas.splice(index, 1);
      atualizarLista();
    };

    botoes.appendChild(btnConcluir);
    botoes.appendChild(btnRemover);
    li.appendChild(texto);
    li.appendChild(botoes);
    lista.appendChild(li);
  });
}

function limparConcluidas() {
  tarefas = tarefas.filter((t) => !t.concluida);
  atualizarLista();
}
