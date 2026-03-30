const API = "http://localhost:3000";

const formulario = document.querySelector(".form");
const nomeAluno = document.querySelector("#nome");
const idadeAluno = document.querySelector("#idade");
const emailAluno = document.querySelector("#email");
const numeroAluno = document.querySelector("#numero");
const listaAlunos = document.querySelector(".lista-alunos");
const btnCadastrar = document.querySelector("#btn-cadastrar");
let idEmedicao = null;

async function salvarAluno(e) {
  e.preventDefault();

  try {
    if (idEmedicao) {
      const resposta = await fetch(API + "/atualizar/" + idEmedicao, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: nomeAluno.value,
          idade: idadeAluno.value,
          email: emailAluno.value,
          telefone: numeroAluno.value,
        }),
      });
      idEmedicao = null;
    } else {
      const body = {
        nome: nomeAluno.value,
        idade: idadeAluno.value,
        email: emailAluno.value,
        telefone: numeroAluno.value,
      };

      await fetch(API + "/cadastro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      console.log(body);

      alert("Aluno Cadastrado com sucesso!");
    }

    buscarAlunos();

    limpaCampos();
  } catch (error) {
    console.log("erro ao salvar aluno: " + error);
  }
}

async function buscarAlunos() {
  try {
    const dados = await fetch(API + "/"); //puxandos os dados necessarios

    const json = await dados.json(); //isso transforma em json

    mostrarAlunos(json);
  } catch (error) {
    console.log("erro ao buscar dados do banco:" + error);
  }
}

function mostrarAlunos(alunos) {
  listaAlunos.innerHTML = "";
  alunos.forEach((aluno) => {
    criarAluno(aluno);
  });
}

function criarAluno(aluno) {
  const li = document.createElement("li");
  const nomeA = document.createElement("h3");
  const idadeA = document.createElement("p");
  const emailA = document.createElement("p");
  const numeroA = document.createElement("p");
  const acoes = document.createElement("div");
  const botaoEditar = document.createElement("button");
  const botaoExcluir = document.createElement("button");

  //funções dos botões
  botaoExcluir.addEventListener("click", () => excluirAluno(aluno.id));
  botaoEditar.addEventListener("click", () => {
    ((nomeAluno.value = aluno.nome),
      (idadeAluno.value = aluno.idade),
      (emailAluno.value = aluno.email),
      (numeroAluno.value = aluno.numero));

    idEmedicao = aluno.id;
    btnCadastrar.textContent = "Editar";
  });
  //adicionando o texto
  nomeA.textContent = aluno.nome;
  idadeA.textContent = aluno.idade;
  emailA.textContent = aluno.email;
  numeroA.textContent = aluno.numero;
  botaoEditar.textContent = "Editar";
  botaoExcluir.textContent = "Excluir";

  //add classes
  li.classList.add("aluno");
  acoes.classList.add("acoes");

  //add filhos
  acoes.append(botaoEditar, botaoExcluir);
  li.append(nomeA, idadeA, emailA, numeroA, acoes);
  listaAlunos.appendChild(li);
}

async function excluirAluno(id) {
  try {
    let confirmarExclusao = confirm("Deseja realmente excluir");

    if (confirmarExclusao) {
      await fetch(API + "/delete/" + id, {
        method: "DELETE",
      });
      buscarAlunos();
    }
  } catch (error) {
    console.log("Erro ao excluir aluno: " + error);
  }
}
function limpaCampos() {
  nomeAluno.value = "";
  idadeAluno.value = "";
  emailAluno.value = "";
  numeroAluno.value = "";

  nomeAluno.focus();
}

formulario.addEventListener("submit", salvarAluno);
buscarAlunos();
