// ---- Tema claro/escuro com localStorage ----
const btnClaro = document.getElementById("claro");
const btnEscuro = document.getElementById("escuro");

function aplicarTema(tema) {
  document.body.className = tema;
  localStorage.setItem("tema", tema);
}

if (btnClaro && btnEscuro) {
  btnClaro.addEventListener("click", () => aplicarTema(""));
  btnEscuro.addEventListener("click", () => aplicarTema("escuro"));
}

const temaSalvo = localStorage.getItem("tema");
if (temaSalvo) aplicarTema(temaSalvo);

// ---- Carrinho com sessionStorage ----
// -------- Lista de produtos com preços --------
const produtos = {
  "Camisa": 50,
  "Boné": 30,
  "Tênis": 120
};

// -------- Atualizar carrinho com valores --------
function atualizarCarrinho() {
  const carrinho = JSON.parse(sessionStorage.getItem("carrinho")) || [];
  const lista = document.getElementById("listaCarrinho");
  const total = document.getElementById("totalCarrinho");

  if (lista) {
    if (carrinho.length === 0) {
      lista.innerHTML = "<p>Carrinho vazio</p>";
      if (total) total.innerHTML = "<strong>Total:</strong> R$ 0,00";
    } else {
      let soma = 0;
      lista.innerHTML = carrinho
        .map((item, index) => {
          soma += produtos[item] || 0;
          return `
            <li class="item-carrinho">
              <span>${item} - R$ ${produtos[item].toFixed(2)}</span>
              <button onclick="removerProduto(${index})">✖</button>
            </li>`;
        })
        .join("");

      if (total) {
        total.innerHTML = `<strong>Total:</strong> R$ ${soma.toFixed(2)}`;
      }
    }
  }
}

// -------- Adicionar item --------
function adicionarProduto(produto) {
  const carrinho = JSON.parse(sessionStorage.getItem("carrinho")) || [];
  carrinho.push(produto);
  sessionStorage.setItem("carrinho", JSON.stringify(carrinho));
  atualizarCarrinho();
}

// -------- Remover item individual --------
function removerProduto(index) {
  let carrinho = JSON.parse(sessionStorage.getItem("carrinho")) || [];
  carrinho.splice(index, 1); // remove o item pelo índice
  sessionStorage.setItem("carrinho", JSON.stringify(carrinho));
  atualizarCarrinho();
}

// -------- Esvaziar carrinho --------
function limparCarrinho() {
  sessionStorage.removeItem("carrinho");
  atualizarCarrinho();
}

// -------- Finalizar compra --------
function finalizarCompra() {
  const carrinho = JSON.parse(sessionStorage.getItem("carrinho")) || [];
  if (carrinho.length === 0) {
    Swal.fire("Carrinho vazio", "Adicione itens antes de finalizar.", "warning");
    return;
  }

  sessionStorage.removeItem("carrinho");
  atualizarCarrinho();
  Swal.fire("Compra Finalizada!", "Obrigada pela sua compra!!", "success");
}

// Inicializa carrinho ao carregar página
atualizarCarrinho();


// ---- Formulário de contato com localStorage e sessionStorage ----
const form = document.getElementById("formContato");

if (form) {
  const nome = document.getElementById("nome");
  const email = document.getElementById("email");
  const mensagem = document.getElementById("mensagem");
  const resposta = document.getElementById("resposta");

  // Salvar rascunho no localStorage
  [nome, email, mensagem].forEach(campo => {
    campo.addEventListener("input", () => {
      localStorage.setItem(campo.id, campo.value);
    });
    campo.value = localStorage.getItem(campo.id) || "";
  });

form.addEventListener("submit", e => {
  e.preventDefault();
  
  const dados = {
    nome: nome.value,
    email: email.value,
    mensagem: mensagem.value
  };
  
  sessionStorage.setItem("contato", JSON.stringify(dados));
  localStorage.removeItem("nome");
  localStorage.removeItem("email");
  localStorage.removeItem("mensagem");
  form.reset();

  // Mostrar mensagem com animação
  resposta.innerText = "Dados enviados e salvos na sessão!";
  resposta.classList.remove("hide");
  resposta.classList.add("show");

  // Sumir após 3 segundos
  setTimeout(() => {
    resposta.classList.remove("show");
    resposta.classList.add("hide");
  }, 3000);
});


  // Recuperar dados da sessão
  const contatoSalvo = sessionStorage.getItem("contato");
  if (contatoSalvo) {
    const dados = JSON.parse(contatoSalvo);
    resposta.innerText = `Último contato: ${dados.nome} - ${dados.email}`;
  }
}

// ---- Evento de alteração no localStorage entre abas ----
window.addEventListener("storage", e => {
  alert(`Alteração detectada em outra aba: ${e.key} = ${e.newValue}`);
});
