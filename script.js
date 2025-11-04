// URL da API dos Simpsons
const apiUrl = "https://apisimpsons.fly.dev/api/personajes?limit=12";

// Elemento principal onde os cards serão adicionados
const container = document.getElementById("container-cards");

// Função para buscar os dados da API
async function carregarPersonagens() {
  try {
    const resposta = await fetch(apiUrl);
    const dados = await resposta.json();

    // A API retorna um array de personagens dentro de "docs"
    const personagens = dados.docs;

    // Criar um card para cada personagem
    personagens.forEach(personagem => {
      const card = document.createElement("div");
      card.classList.add("card");

      const imagem = document.createElement("img");
      imagem.src = personagem.Imagen;
      imagem.alt = personagem.Nombre;

      const nome = document.createElement("h2");
      nome.textContent = personagem.Nombre;

      const descricao = document.createElement("p");
      descricao.textContent = personagem.Historia || "Sem descrição disponível.";

      // Montar o card
      card.appendChild(imagem);
      card.appendChild(nome);
      card.appendChild(descricao);

      // Adicionar no container
      container.appendChild(card);
    });
  } catch (erro) {
    console.error("Erro ao carregar os personagens:", erro);
    container.innerHTML = "<p>Não foi possível carregar os personagens 😢</p>";
  }
}

// Executar a função ao carregar a página
carregarPersonagens();
