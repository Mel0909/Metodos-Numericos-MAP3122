/* ============================================================
   MAP3122 — Cálculo Numérico
   Navegação compartilhada + blocos retráteis
   ============================================================ */

const MODULOS = [
  { file:'modulo-01.html', num:'01', title:'Zeros de funções',      prova:'Provinha 1' },
  { file:'modulo-02.html', num:'02', title:'Sistemas lineares',      prova:'Provinha 2' },
  { file:'modulo-03.html', num:'03', title:'Mínimos quadrados',      prova:'Provinha 3' },
  { file:'modulo-04.html', num:'04', title:'Interpolação polinomial',prova:'Provinha 4' },
  { file:'modulo-05.html', num:'05', title:'Integração numérica',    prova:'Provinha 5' },
  { file:'modulo-06.html', num:'06', title:'EDOs',                   prova:'Provinha 6' }
];

const EXTRAS = [
  { file:'testes.html', num:'T',  title:'Provinhas 2025 · 2026' },
  { file:'eps.html',    num:'EP', title:'Exercícios-programa' }
];

(function buildSidebar(){
  const host = document.getElementById('sidebarNav');
  if(!host) return;
  const here = location.pathname.split('/').pop() || 'index.html';

  const item = (m) => {
    const active = m.file === here;
    const tag = active ? 'span' : 'a';
    const href = active ? '' : ` href="${m.file}"`;
    return `<${tag} class="side-item${active ? ' active' : ''}"${href}>
      <span class="side-num">${m.num}</span>
      <span class="side-title">${m.title}</span>
    </${tag}>`;
  };

  host.innerHTML =
    `<div class="side-group">
       <div class="side-label">Os 6 módulos</div>
       ${MODULOS.map(item).join('')}
     </div>
     <div class="side-group">
       <div class="side-label">Material</div>
       ${EXTRAS.map(item).join('')}
     </div>`;
})();

/* ---------- menu retrátil ---------- */
(function menu(){
  const btn = document.getElementById('menuToggle');
  if(!btn) return;
  const KEY = 'map3122-nav';
  /* localStorage pode lançar em file:// — a navegação não pode depender dela */
  const lembra = {
    ler:    () => { try { return localStorage.getItem(KEY); } catch(e) { return null; } },
    gravar: v  => { try { localStorage.setItem(KEY, v); } catch(e) {} }
  };
  /* No celular o menu começa fechado — aberto, ele empurra o conteúdo para
     baixo de uma tela inteira de navegação. No desktop começa aberto.
     Em qualquer um dos dois, a escolha do usuário manda. */
  const estado = lembra.ler();
  const estreito = window.matchMedia('(max-width: 900px)').matches;
  if(estado === 'off' || (estado === null && estreito)){
    document.body.classList.add('nav-collapsed');
  }
  btn.setAttribute('aria-expanded', String(!document.body.classList.contains('nav-collapsed')));
  btn.addEventListener('click', () => {
    const off = document.body.classList.toggle('nav-collapsed');
    btn.setAttribute('aria-expanded', String(!off));
    lembra.gravar(off ? 'off' : 'on');
  });
})();

/* ---------- blocos retráteis (demonstrações e resoluções) ---------- */
function ligaToggles(){
  document.querySelectorAll('.demo-btn, .sol-btn').forEach(btn => {
    if(btn.dataset.wired) return;
    const alvo = btn.nextElementSibling;
    if(!alvo || !alvo.classList.contains('proof-block')) return;
    btn.dataset.wired = '1';
    const aberto = btn.dataset.open || 'Ocultar ↑';
    const fechado = btn.dataset.closed || btn.textContent.trim();
    btn.addEventListener('click', () => {
      const on = alvo.classList.toggle('open');
      btn.classList.toggle('open', on);
      btn.textContent = on ? aberto : fechado;
      if(on && window.MathJax && window.MathJax.typesetPromise){
        window.MathJax.typesetPromise([alvo]);
      }
    });
  });
}
ligaToggles();

/* ---------- abrir tudo / fechar tudo ---------- */
document.querySelectorAll('[data-expand-all]').forEach(btn => {
  btn.addEventListener('click', () => {
    const escopo = document.querySelector(btn.dataset.expandAll) || document;
    const fechados = escopo.querySelectorAll('.proof-block:not(.open)');
    const alvo = fechados.length ? fechados : escopo.querySelectorAll('.proof-block.open');
    const abrir = fechados.length > 0;
    alvo.forEach(bl => {
      const b = bl.previousElementSibling;
      if(b && (b.classList.contains('sol-btn') || b.classList.contains('demo-btn'))) b.click();
    });
    btn.textContent = abrir ? 'Fechar todas as resoluções' : 'Abrir todas as resoluções';
  });
});

/* ---------- tabelas numéricas rolam sozinhas em tela estreita ---------- */
document.querySelectorAll('.ntable').forEach(tab => {
  const pai = tab.parentElement;
  if(pai && pai.classList.contains('tbl-scroll')) return;
  const caixa = document.createElement('div');
  caixa.className = 'tbl-scroll';
  tab.parentNode.insertBefore(caixa, tab);
  caixa.appendChild(tab);
});
