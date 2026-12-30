(() => {
  'use strict';

  const grid = document.getElementById('grid');
  const filters = document.getElementById('filters');
  const status = document.getElementById('status');

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };

  /* Cards */
  const cards = SITES.map(({ nome, tipo, real, url, imagem, cor }) => {
    const item = el('li');
    const card = el(url ? 'a' : 'div', 'card');
    if (cor) card.style.backgroundColor = cor;
    if (url) {
      card.href = url;
      card.target = '_blank';
      card.rel = 'noopener';
    }

    const info = el('div', 'card-info');
    info.append(
      el('span', 'card-origin', real ? 'Projeto real' : 'Página fictícia'),
      el('h2', '', nome),
      el('p', '', tipo),
      el('span', 'card-link', url ? 'Visitar site' : 'Link em breve'),
    );

    const win = el('div', 'window');
    const bar = el('div', 'window-bar');
    bar.append(el('i'), el('i'), el('i'), el('span', '', url ? new URL(url).hostname : 'em breve'));
    const view = el('div', 'window-view');
    if (imagem) {
      const img = el('img');
      img.loading = 'lazy';
      img.alt = '';
      /* Prints longos rolam mais devagar, para a velocidade parecer a mesma */
      img.addEventListener('load', () => {
        const travel = Math.max(0, img.offsetHeight - view.offsetHeight);
        img.style.setProperty('--time', `${Math.max(1, travel / 260).toFixed(1)}s`);
        img.classList.toggle('scrolls', travel > 0);
      });
      img.src = imagem;
      view.append(img);
    }
    win.append(bar, view);

    card.append(info, win);
    item.append(card);
    grid.append(item);
    return { item, tipo };
  });

  /* Filtros: só aparecem quando há mais de um tipo */
  const tipos = [...new Set(SITES.map((s) => s.tipo))];
  if (tipos.length > 1) {
    ['Todos', ...tipos].forEach((nome, i) => {
      const button = el('button', 'filter', nome);
      button.type = 'button';
      button.setAttribute('aria-pressed', String(i === 0));
      button.addEventListener('click', () => {
        [...filters.children].forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
        let total = 0;
        cards.forEach(({ item, tipo }) => {
          item.hidden = i !== 0 && tipo !== nome;
          if (!item.hidden) total += 1;
        });
        status.textContent = total === 1 ? '1 site encontrado' : `${total} sites encontrados`;
      });
      filters.append(button);
    });
  } else {
    filters.remove();
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
