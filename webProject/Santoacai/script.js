const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menu.addEventListener('click', () => {
  const aberto = nav.classList.toggle('aberto');
  menu.setAttribute('aria-expanded', String(aberto));
  menu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
});
const form = document.querySelector('.formulario-cadastro');
const senha = document.querySelector('#senha');
const confirmar = document.querySelector('#confirmar-senha');
if (form && senha && confirmar) {
  function validarSenha() {
    confirmar.setCustomValidity(senha.value === confirmar.value ? '' : 'As senhas precisam ser iguais.');
  }
  senha.addEventListener('input', validarSenha);
  confirmar.addEventListener('input', validarSenha);
  form.addEventListener('submit', event => {
    event.preventDefault();
    validarSenha();
    if (form.reportValidity()) alert('Formulário validado. O cadastro ainda não está conectado a um servidor.');
  });
} else if (form && form.classList.contains('formulario-login')) {
  const mensagem = document.querySelector('.mensagem-login');
  function informar(texto) {
    mensagem.textContent = texto;
    mensagem.hidden = false;
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    informar('Login ainda não conectado a um servidor.');
  });
  document.querySelector('#recuperar-senha').addEventListener('click', event => {
    event.preventDefault();
    informar('Recuperação de senha ainda não configurada.');
  });
}
document.querySelectorAll('.cadastro-social button').forEach(botao => botao.addEventListener('click', () => alert('Integração de login social ainda não configurada.')));

// Fecha o menu mobile ao selecionar um link ou pressionar Escape.
function fecharMenu() {
  nav.classList.remove('aberto');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Abrir menu');
}
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', fecharMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('aberto')) {
    fecharMenu();
    menu.focus();
  }
});
window.matchMedia('(max-width: 700px)').addEventListener('change', fecharMenu);
