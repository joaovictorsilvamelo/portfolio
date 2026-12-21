// Monta o rodapé e as listas de projetos a partir de dados.js.

function criarLink(texto, url) {
  const a = document.createElement("a");
  a.textContent = texto;
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener";
  return a;
}

function montarRodape() {
  const rodape = document.getElementById("rodape");
  if (!rodape) return;
  const email = document.createElement("p");
  email.appendChild(criarLink(PERFIL.email, "mailto:" + PERFIL.email));
  email.firstChild.removeAttribute("target");
  const lista = document.createElement("ul");
  lista.className = "links";
  for (const link of PERFIL.links) {
    const item = document.createElement("li");
    item.appendChild(criarLink(link.nome, link.url));
    lista.appendChild(item);
  }
  rodape.replaceChildren(email, lista);
}

function criarCard(projeto) {
  const card = document.createElement("article");
  card.className = "card";

  const titulo = document.createElement("h3");
  titulo.textContent = projeto.titulo;

  const descricao = document.createElement("p");
  descricao.textContent = projeto.descricao;

  const tags = document.createElement("ul");
  tags.className = "tags";
  for (const tecnologia of projeto.tecnologias) {
    const tag = document.createElement("li");
    tag.textContent = tecnologia;
    tags.appendChild(tag);
  }

  const links = document.createElement("p");
  links.className = "links-projeto";
  for (const link of projeto.links) {
    links.appendChild(criarLink(link.nome, link.url));
  }

  card.append(titulo, descricao, tags, links);
  return card;
}

function montarProjetos(idLista, somenteDestaques) {
  const lista = document.getElementById(idLista);
  if (!lista) return;
  const projetos = somenteDestaques ? PROJETOS.filter(p => p.destaque) : PROJETOS;
  lista.replaceChildren(...projetos.map(criarCard));
}

montarRodape();
montarProjetos("lista-destaques", true);
montarProjetos("lista-projetos", false);
