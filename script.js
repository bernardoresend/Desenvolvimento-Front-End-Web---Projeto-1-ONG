
/* --------------------- MENU MOBILE --------------------- */

const menuDiv = document.getElementById('menu-mobile');
const btnAnimar = document.getElementById('btn-menu');

function animarmenu() {
  if (!menuDiv) return;
  menuDiv.classList.toggle('abrirmenu');
  if (btnAnimar) btnAnimar.classList.toggle('ativarmenu');
}


function animar() {
  const btn = document.getElementById('btn-menu');
  if (btn) btn.classList.toggle('ativar');
}

if (menuDiv) {
  menuDiv.addEventListener('click', animarmenu);
}


window.addEventListener("scroll", function () {
  let header = document.querySelector('#header');
  if (header) header.classList.toggle('rolagem', window.scrollY > 0);
});

/* --------------------- SLIDER AUTOMÁTICO --------------------- */

let count = 1;
try {
  const radio1 = document.getElementById('radio1');
  if (radio1) radio1.checked = true;

  setInterval(function () {
    nextImage();
  }, 4000);

} catch (err) {
  // slider não existe na página atual
}

function nextImage() {
  const max = 5; // quantidade de slides
  count++;
  if (count > max) count = 1;

  const r = document.getElementById("radio" + count);
  if (r) r.checked = true;
}

/* --------------------- VALIDAÇÃO DO FORMULÁRIO (somente cadastro.html) --------------------- */

const form = document.getElementById("form");

const nome = document.getElementById("nome");
const email = document.getElementById("email");
const telefone = document.getElementById("telefone");
const CPF = document.getElementById("CPF");
const data = document.getElementById("data");
const endereco = document.getElementById("endereco");
const CEP = document.getElementById("CEP");
const cidade = document.getElementById("cidade");
const estado = document.getElementById("estado");

/* Se não existir form (ou seja, se não for a página de cadastro), o script não quebra */
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    checkForm();
  });

  const inputs = [nome, email, telefone, CPF, data, endereco, CEP, cidade, estado];

  inputs.forEach(inp => {
    if (!inp) return;
    inp.addEventListener('blur', () => {
      switch (inp.id) {
        case 'nome': checkInputNome(); break;
        case 'email': checkInputEmail(); break;
        case 'telefone': checkInputTelefone(); break;
        case 'CPF': checkInputCPF(); break;
        case 'data': checkInputData(); break;
        case 'endereco': checkInputEndereco(); break;
        case 'CEP': checkInputCEP(); break;
        case 'cidade': checkInputCidade(); break;
        case 'estado': checkInputEstado(); break;
      }
    });
  });
}

/* --------------------- FUNÇÕES DE VALIDAÇÃO --------------------- */

function checkInputNome(){
  if(!nome) return;
  const value = nome.value.trim();
  if(value === "") errorInput(nome, "O campo Nome Completo é obrigatório.");
  else successInput(nome);
}

function checkInputEmail(){
  if(!email) return;
  const value = email.value.trim();
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if(value === "") errorInput(email, "O campo E-mail é obrigatório.");
  else if(!re.test(value)) errorInput(email, "Digite um e-mail válido.");
  else successInput(email);
}

function checkInputTelefone(){
  if(!telefone) return;
  const value = telefone.value.trim();
  if(value === "") errorInput(telefone, "O campo Telefone é obrigatório.");
  else if(value.replace(/\D/g,'').length < 11) errorInput(telefone, "O Telefone precisa ter 11 dígitos.");
  else successInput(telefone);
}

function checkInputCPF(){
  if(!CPF) return;
  const value = CPF.value.trim();
  if(value === "") errorInput(CPF, "O campo CPF é obrigatório.");
  else if(value.replace(/\D/g,'').length < 11) errorInput(CPF, "O CPF precisa ter 11 dígitos.");
  else successInput(CPF);
}

function checkInputData(){
  if(!data) return;
  const value = data.value.trim();
  if(value === "") errorInput(data, "O campo Data de Nascimento é obrigatório.");
  else if(value.length < 10) errorInput(data, "A Data deve estar completa (DD/MM/AAAA).");
  else successInput(data);
}

function checkInputEndereco(){
  if(!endereco) return;
  const value = endereco.value.trim();
  if(value === "") errorInput(endereco, "O campo Endereço é obrigatório.");
  else successInput(endereco);
}

function checkInputCEP(){
  if(!CEP) return;
  const value = CEP.value.trim();
  if(value === "") errorInput(CEP, "O campo CEP é obrigatório.");
  else if(value.replace(/\D/g,'').length < 8) errorInput(CEP, "O CEP deve ter 8 dígitos.");
  else successInput(CEP);
}

function checkInputCidade(){
  if(!cidade) return;
  const value = cidade.value.trim();
  if(value === "") errorInput(cidade, "O campo Cidade é obrigatório.");
  else successInput(cidade);
}

function checkInputEstado(){
  if(!estado) return;
  const value = estado.value.trim();
  if(value === "") errorInput(estado, "O campo Estado é obrigatório.");
  else successInput(estado);
}

/* Exibe erro */
function errorInput(input, message){
  const formItem = input.parentElement;
  const textMessage = formItem.querySelector(".error-message");
  textMessage.innerText = message;
  formItem.classList.add("error");
}

/* Remove erro */
function successInput(input){
  const formItem = input.parentElement;
  const textMessage = formItem.querySelector(".error-message");
  textMessage.innerText = "";
  formItem.classList.remove("error");
}

/* Verifica todos os campos */
function checkForm(){
  checkInputNome();
  checkInputEmail();
  checkInputTelefone();
  checkInputCPF();
  checkInputData();
  checkInputEndereco();
  checkInputCEP();
  checkInputCidade();
  checkInputEstado();

  const formItems = form.querySelectorAll(".form-content");
  const isValid = [...formItems].every((item) => !item.classList.contains("error"));

  if(isValid){
    alert("Cadastro Enviado com Sucesso!");
    form.reset();
    formItems.forEach(i => i.classList.remove('error'));
  }
}