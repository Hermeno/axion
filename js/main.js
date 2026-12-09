// O site é estático: o formulário abre o email do visitante já preenchido.
// shortcut: sem programa de email no computador do visitante, nada abre; para envio direto, ligar o Web3Forms com uma chave.
var form = document.getElementById('contact-form');

form.addEventListener('submit', function (e) {
  e.preventDefault();
  var d = new FormData(form);
  var body = d.get('mensagem') + '\n\n' + d.get('nome') + '\n' + d.get('email') +
    (d.get('telefone') ? '\n' + d.get('telefone') : '');
  location.href = 'mailto:herminiomacamo6@gmail.com' +
    '?subject=' + encodeURIComponent(d.get('assunto') || 'Contacto pelo portfólio') +
    '&body=' + encodeURIComponent(body);
});

// "Fale Comigo" no rodapé: leva o email para o formulário de contacto.
document.getElementById('quick-form').addEventListener('submit', function (e) {
  e.preventDefault();
  form.email.value = e.target.email.value;
  document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
  form.nome.focus({ preventScroll: true });
});
