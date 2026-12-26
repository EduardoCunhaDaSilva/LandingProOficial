/*
  SITES DO CATÁLOGO
  Para adicionar um site:
    1. Salve o print da página inteira em assets/img/projetos/ (na pasta do site principal)
       (de preferência .webp com 960px de largura)
    2. Copie um bloco { ... } abaixo e preencha:
         nome   - nome do projeto
         tipo   - "Landing page", "Site institucional", "Loja virtual"...
                  Os botões de filtro são criados sozinhos a partir daqui.
         url    - endereço completo, com https:// (vazio = "Link em breve")
         imagem - caminho do print, começando com ../assets/img/projetos/
         cor    - cor de fundo do card (escura, porque o texto é branco)
  Os sites aparecem na mesma ordem desta lista.
*/
const SITES = [
  {
    nome: 'Visto Americano',
    tipo: 'Landing page',
    url: 'https://vistos.diegosousaoficial.com.br/',
    imagem: '../assets/img/projetos/vistos-full.webp',
    cor: '#a50614',
  },
  {
    nome: 'Diego Sousa',
    tipo: 'Landing page',
    url: 'https://diegosousaoficial.com.br/',
    imagem: '../assets/img/projetos/diego-sousa-full.webp',
    cor: '#0a1430',
  },
  {
    nome: 'Educa Fácil EAD',
    tipo: 'Site institucional',
    url: 'https://educafaciloficial.com.br/',
    imagem: '../assets/img/projetos/educa-facil-full.webp',
    cor: '#0b2fb8',
  },
  {
    nome: 'Multiverso 616',
    tipo: 'Loja virtual',
    url: 'https://ironman.landingprooficial.com.br/#catalogo',
    imagem: '../assets/img/projetos/multiverso-616-full.webp',
    cor: '#3d0508',
  },
];
