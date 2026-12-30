/*
  PROJETOS DO PORTFÓLIO
  Para adicionar um site, copie um bloco { ... } e preencha:
    nome   - nome do projeto
    tipo   - "Landing page", "Site institucional"...
    url    - endereço completo, com https:// (vazio = aparece "Link em breve")
    imagem - print do site. Se for um print da página inteira (bem comprido),
             ele "rola" sozinho dentro do navegador conforme a pessoa desce.
    imagemMobile - print da versão de celular do site (opcional). Aparece em
             telas pequenas; sem ele, o celular mostra a "imagem" normal.
    cor    - cor de fundo do painel (escura, porque o texto é branco)
*/
const PROJETOS = [
  {
    nome: 'Visto Americano',
    tipo: 'Landing page',
    url: 'https://vistos.diegosousaoficial.com.br/',
    imagem: 'assets/img/projetos/vistos-full.webp',
    imagemMobile: 'assets/img/projetos/vistos-mobile.webp',
    cor: '#a50614',
  },
  {
    nome: 'Diego Sousa',
    tipo: 'Landing page',
    url: 'https://diegosousaoficial.com.br/',
    imagem: 'assets/img/projetos/diego-sousa-full.webp',
    imagemMobile: 'assets/img/projetos/diego-sousa-mobile.webp',
    cor: '#0a1430',
  },
  {
    nome: 'Educa Fácil EAD',
    tipo: 'Site institucional',
    url: 'https://educafaciloficial.com.br/',
    imagem: 'assets/img/projetos/educa-facil-full.webp',
    imagemMobile: 'assets/img/projetos/educa-facil-mobile.webp',
    cor: '#0b2fb8',
  },
];

(() => {
  'use strict';

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };

  const list = document.getElementById('projectsGrid');

  PROJETOS.forEach(({ nome, tipo, url, imagem, imagemMobile, cor }) => {
    const slot = el('div', 'project-slot');
    const card = el(url ? 'a' : 'div', 'project');
    if (cor) card.style.backgroundColor = cor;
    if (url) {
      card.href = url;
      card.target = '_blank';
      card.rel = 'noopener';
    }

    const info = el('div', 'project-info');
    info.append(
      el('p', 'project-type', tipo),
      el('h3', '', nome),
      el('span', url ? 'btn btn-light' : 'project-soon', url ? 'Visitar site' : 'Link em breve'),
    );

    const win = el('div', 'window project-window');
    const bar = el('div', 'window-bar');
    bar.append(el('i'), el('i'), el('i'), el('span', '', url ? new URL(url).hostname : 'em breve'));
    const view = el('div', 'window-view');
    if (imagem) {
      const picture = el('picture');
      if (imagemMobile) {
        const source = el('source');
        source.media = '(max-width: 560px)';
        source.srcset = imagemMobile;
        picture.append(source);
      }
      const img = el('img');
      img.loading = 'lazy';
      img.decoding = 'async';
      img.alt = `Página do projeto ${nome}`;
      picture.append(img);
      view.append(picture);
      img.src = imagem;
    }
    win.append(bar, view);

    card.append(info, win);
    slot.append(card);
    list.append(slot);
  });
})();
