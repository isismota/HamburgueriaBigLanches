// app.js — Checkout mínimo com validação simples de telefone (DDD + número) e mensagens de erro claras
// COMMIT 1 (validação): função de validação + eventos para checar o campo telefone

const form = document.getElementById('checkoutForm');
const elTelefone = document.getElementById('telefone');
const elErroTelefone = document.getElementById('erro-telefone');

const elNome = document.getElementById('nome');
const elErroNome = document.getElementById('erro-nome');

const elEndereco = document.getElementById('endereco');
const elErroEndereco = document.getElementById('erro-endereco');

const pagamento = document.getElementById('pagamento');

function limparMensagens() {
  elErroNome.textContent = '';
  elErroTelefone.textContent = '';
  elErroEndereco.textContent = '';
}

// Valida telefone aceitando 11 dígitos (DDD + número). Ex.: 11912345678 ou 11 91234-5678
function validaTelefoneComDDD(valor) {
  const somenteDigitos = valor.replace(/\D/g, '');
  return /^\d{11}$/.test(somenteDigitos);
}

// COMMIT 2 (mensagem de erro clara): mostrar mensagem específica sob o campo telefone
function validarTelefoneMostrarErro() {
  const ok = validaTelefoneComDDD(elTelefone.value);
  if (!ok) {
    elErroTelefone.textContent = 'Informe DDD + número (ex.: 11 91234-5678)';
  } else {
    elErroTelefone.textContent = '';
  }
  return ok;
}

function validarNome() {
  if (!elNome.value.trim()) {
    elErroNome.textContent = 'Digite seu nome completo.';
    return false;
  }
  elErroNome.textContent = '';
  return true;
}

function validarEndereco() {
  if (!elEndereco.value.trim()) {
    elErroEndereco.textContent = 'Informe seu endereço (rua, número, bairro).';
    return false;
  }
  elErroEndereco.textContent = '';
  return true;
}

// Eventos de validação
elTelefone.addEventListener('blur', validarTelefoneMostrarErro);
elNome.addEventListener('blur', validarNome);
elEndereco.addEventListener('blur', validarEndereco);

// Submit do formulário (simulação de ir para pagamento/PIX)
form.addEventListener('submit', (e) => {
  e.preventDefault();
  limparMensagens();
  const okNome = validarNome();
  const okTel = validarTelefoneMostrarErro();
  const okEnd = validarEndereco();
  if (okNome && okTel && okEnd) {
    pagamento.classList.remove('hidden');
    pagamento.scrollIntoView({ behavior: 'smooth' });
  }
});
