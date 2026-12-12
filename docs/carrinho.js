/* Carrinho Luzcor: guarda as peças no navegador e envia o pedido pelo WhatsApp da loja.
   Qualquer página pode adicionar itens com um botão <button data-add='{"id","nome","preco",...}'>. */
(function () {
  var KEY = 'luzcor-carrinho-v1';
  var WHATS = '554232731964';
  var SITE = 'https://www.luzcor.com.br';

  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return mem; } }
  function save(c) { mem = c; try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} render(); }
  var mem = [];
  function brl(v) { return 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function total(c) { return c.reduce(function (s, i) { return s + i.preco * i.qtd; }, 0); }
  function count(c) { return c.reduce(function (s, i) { return s + i.qtd; }, 0); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (ch) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]; }); }

  function add(it) {
    var c = load(), f = c.filter(function (i) { return i.id === it.id; })[0];
    if (f) { if (!it.max || f.qtd < it.max) f.qtd++; }
    else { it.qtd = 1; c.push(it); }
    save(c);
    toast(it.nome + (it.variante ? ' · ' + it.variante : ''));
  }

  function toast(nome) {
    var t = document.getElementById('cart-toast');
    if (!t) { t = document.createElement('div'); t.id = 'cart-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.innerHTML = '<span>Adicionado ao carrinho: <b>' + esc(nome) + '</b></span><a href="/carrinho/">Ver carrinho</a>';
    t.className = 'on';
    clearTimeout(t._h); t._h = setTimeout(function () { t.className = ''; }, 3800);
  }

  function render() {
    var c = load(), n = count(c);
    document.querySelectorAll('[data-cart-count]').forEach(function (e) { e.textContent = n ? n : ''; e.hidden = !n; });
    var fab = document.getElementById('cart-fab');
    if (!fab && n && !document.getElementById('cart-root')) {
      fab = document.createElement('a'); fab.id = 'cart-fab'; fab.href = '/carrinho/'; document.body.appendChild(fab);
    }
    if (fab) { fab.hidden = !n; fab.innerHTML = '<b>' + n + '</b> ' + (n === 1 ? 'peça' : 'peças') + ' · ' + brl(total(c)) + ' <span>Ver carrinho →</span>'; }
    var root = document.getElementById('cart-root');
    if (root) page(root, c);
  }

  function page(root, c) {
    var form = document.getElementById('cart-form'), empty = document.getElementById('cart-empty');
    if (!c.length) { root.innerHTML = ''; form.hidden = true; empty.hidden = false; return; }
    form.hidden = false; empty.hidden = true;
    root.innerHTML = c.map(function (i, k) {
      return '<li class="ci">' +
        '<a class="ci-img" href="' + esc(i.url) + '"><img src="' + esc(i.foto) + '" alt="" width="96" height="96"></a>' +
        '<div class="ci-tx"><a href="' + esc(i.url) + '"><b>' + esc(i.nome) + '</b></a>' +
        (i.variante ? '<span>' + esc(i.variante) + '</span>' : '') +
        (i.codigo ? '<span>Cód. ' + esc(i.codigo) + '</span>' : '') +
        '<span>' + brl(i.preco) + ' cada' + (i.de ? ' <s>' + brl(i.de) + '</s>' : '') + '</span>' +
        (i.max === 1 ? '<em>Última peça</em>' : '') + '</div>' +
        '<div class="ci-q"><button type="button" data-q="-1" data-k="' + k + '" aria-label="Diminuir">−</button><output>' + i.qtd + '</output>' +
        '<button type="button" data-q="1" data-k="' + k + '" aria-label="Aumentar"' + (i.max && i.qtd >= i.max ? ' disabled' : '') + '>+</button></div>' +
        '<div class="ci-sub"><b>' + brl(i.preco * i.qtd) + '</b><button type="button" data-rm="' + k + '">Remover</button></div></li>';
    }).join('');
    var economia = c.reduce(function (s, i) { return s + (i.de ? (i.de - i.preco) * i.qtd : 0); }, 0);
    document.getElementById('cart-total').innerHTML = brl(total(c)) + (economia > 0 ? '<small>Você economiza ' + brl(economia) + ' com as ofertas</small>' : '');
  }

  function mensagem(c, f) {
    var L = ['Olá, Luzcor! Quero fazer este pedido pelo site:', ''];
    c.forEach(function (i, k) {
      L.push((k + 1) + '. ' + i.qtd + '× ' + i.nome + (i.variante ? ' (' + i.variante + ')' : '') + (i.codigo ? ' · cód. ' + i.codigo : ''));
      L.push('   ' + brl(i.preco) + ' cada' + (i.qtd > 1 ? ' = ' + brl(i.preco * i.qtd) : ''));
      L.push('   ' + SITE + i.url);
    });
    L.push('', 'Total: ' + brl(total(c)) + ' (' + count(c) + (count(c) === 1 ? ' peça)' : ' peças)'));
    L.push('', 'Nome: ' + f.nome);
    if (f.cidade) L.push('Cidade: ' + f.cidade);
    L.push('Entrega: ' + f.entrega);
    L.push('Pagamento: ' + f.pagamento);
    if (f.obs) L.push('Observação: ' + f.obs);
    L.push('', 'Podem confirmar a disponibilidade e o frete?');
    return L.join('\n');
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-add]');
    if (b) { e.preventDefault(); try { add(JSON.parse(b.getAttribute('data-add'))); } catch (x) {} return; }
    var q = e.target.closest('[data-q]'), r = e.target.closest('[data-rm]');
    if (q || r) {
      var c = load(), k = +(q || r).getAttribute(q ? 'data-k' : 'data-rm');
      if (r) c.splice(k, 1);
      else { c[k].qtd += +q.getAttribute('data-q'); if (c[k].max && c[k].qtd > c[k].max) c[k].qtd = c[k].max; if (c[k].qtd < 1) c.splice(k, 1); }
      save(c);
    }
    if (e.target.id === 'cart-clear') { if (confirmClear()) save([]); }
  });
  function confirmClear() { var b = document.getElementById('cart-clear'); if (b.dataset.sure) return true; b.dataset.sure = '1'; b.textContent = 'Clique de novo para esvaziar'; setTimeout(function () { delete b.dataset.sure; b.textContent = 'Esvaziar carrinho'; }, 3000); return false; }

  document.addEventListener('submit', function (e) {
    if (e.target.id !== 'cart-form') return;
    e.preventDefault();
    var c = load(); if (!c.length) return;
    var d = new FormData(e.target), f = {};
    d.forEach(function (v, k) { f[k] = String(v).trim(); });
    window.open('https://wa.me/' + WHATS + '?text=' + encodeURIComponent(mensagem(c, f)), '_blank', 'noopener');
    var ok = document.getElementById('cart-sent'); if (ok) ok.hidden = false;
  });

  mem = load();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render); else render();
  window.addEventListener('storage', render);
})();
