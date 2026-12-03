const taxaEntrega = 4.20;
const fmt = v => 'R$' + v.toFixed(2).replace('.', ',');
const fmtItem = v => 'R$ ' + v.toFixed(2).replace('.', ',');

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.getElementById('primary-navigation');

if (menuToggle && navigation) {
  const closeMenu = () => {
    navigation.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    navigation.classList.toggle('is-open', !isOpen);
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
  });

  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });
}

function atualizar() {
  const itens = document.querySelectorAll('.item');
  const resumo = document.getElementById('resumo-itens');
  resumo.innerHTML = '';
  let subtotal = 0;

  itens.forEach(item => {
    const preco = parseFloat(item.dataset.preco);
    const qtd = parseInt(item.querySelector('.num').textContent, 10);
    const nome = item.querySelector('h3').textContent;
    const totalItem = preco * qtd;
    subtotal += totalItem;

    item.querySelector('.preco').textContent = fmtItem(totalItem);

    const linha = document.createElement('div');
    linha.className = 'linha';
    linha.innerHTML = `<span>${nome} (500ml)${qtd > 1 ? ' x' + qtd : ''}</span><span>${fmt(totalItem)}</span>`;
    resumo.appendChild(linha);
  });

  const vazio = itens.length === 0;
  document.getElementById('vazio').classList.toggle('ativo', vazio);
  document.getElementById('finalizar').disabled = vazio;

  const taxa = vazio ? 0 : taxaEntrega;
  document.getElementById('subtotal').textContent = fmt(subtotal);
  document.getElementById('taxa').textContent = fmt(taxa);
  document.getElementById('total').textContent = fmt(subtotal + taxa);
}

document.getElementById('lista-itens').addEventListener('click', e => {
  const item = e.target.closest('.item');
  if (!item) return;
  const num = item.querySelector('.num');

  if (e.target.closest('.mais')) {
    num.textContent = parseInt(num.textContent, 10) + 1;
  } else if (e.target.closest('.menos')) {
    num.textContent = Math.max(1, parseInt(num.textContent, 10) - 1);
  } else if (e.target.closest('.btn-remover')) {
    item.remove();
  } else {
    return;
  }
  atualizar();
});

document.getElementById('finalizar').addEventListener('click', () => {
  window.location.href = 'checkout.html';
});

atualizar();
