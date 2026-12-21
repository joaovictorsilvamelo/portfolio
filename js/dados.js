// Dados do portfólio. Para atualizar o site, mexa só neste arquivo.

const PERFIL = {
  nome: "João Victor Silva Melo",
  email: "joaovictorsilvam@gmail.com",
  links: [
    { nome: "GitHub", url: "https://github.com/joaovictorsilvamelo" },
    { nome: "LinkedIn", url: "https://www.linkedin.com/in/jo%C3%A3o-victor-silva-melo-b34a703b3/" },
    { nome: "Instagram", url: "https://www.instagram.com/jotinhabicholoko/" }
  ]
};

// Para adicionar um projeto, copie um bloco { ... } e troque os textos.
// destaque: true faz o projeto aparecer também na página inicial.
const PROJETOS = [
  {
    titulo: "Biblioteca com SQLite",
    descricao: "Cadastro, empréstimo e remoção de livros num banco SQLite que roda no navegador, sem servidor.",
    tecnologias: ["JavaScript", "SQLite", "HTML", "Bootstrap"],
    destaque: true,
    links: [
      { nome: "Código", url: "https://github.com/joaovictorsilvamelo/biblioteca-sqlite-web" }
    ]
  },
  {
    titulo: "Lógica em C",
    descricao: "Exercícios de lógica do 1º período de Sistemas de Informação, com o trabalho final Loja Doce: menu de compras com controle de saldo.",
    tecnologias: ["C"],
    destaque: true,
    links: [
      { nome: "Código", url: "https://github.com/joaovictorsilvamelo/logica-em-c" },
      { nome: "Loja Doce", url: "https://github.com/joaovictorsilvamelo/logica-em-c/tree/main/ESAMC/1%C2%B0%20per%C3%ADodo/Programa%C3%A7%C3%A3o/1%C2%B0%20Semestre%20C%20-%20Kenji/Trabalho%20final%20-%20Loja%20Doce" }
    ]
  },
  {
    titulo: "Python no beecrowd",
    descricao: "Soluções dos problemas 1000 a 1017 do beecrowd.",
    tecnologias: ["Python"],
    destaque: true,
    links: [
      { nome: "Código", url: "https://github.com/joaovictorsilvamelo/python-exercicios" }
    ]
  },
  {
    titulo: "Exercícios de Oficina de Programação",
    descricao: "Resoluções das listas da disciplina: HTML, CSS, Bootstrap, JavaScript e SQL.",
    tecnologias: ["HTML", "CSS", "JavaScript", "SQL"],
    destaque: false,
    links: [
      { nome: "Código", url: "https://github.com/joaovictorsilvamelo/oficina-de-programacao" }
    ]
  },
  {
    titulo: "Este portfólio",
    descricao: "Site estático em HTML e CSS, com os projetos e os contatos carregados de um arquivo de dados em JavaScript.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    destaque: false,
    links: [
      { nome: "Código", url: "https://github.com/joaovictorsilvamelo/portfolio" }
    ]
  }
];
