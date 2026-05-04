"use strict";

const form = document.getElementById('form-atendimento');
const inputCliente = document.getElementById('cliente');
const selectServico = document.getElementById('servico');
const inputPlaca = document.getElementById('placa');
const erroEl = document.getElementById('erro');
const lista = document.getElementById('lista-atendimentos');
const totalEl = document.getElementById('total-atendidos');

const STORAGE_KEY = 'brilhoRapidoAtendimentos';

let atendimentos = [];

function carregar() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    atendimentos = raw ? JSON.parse(raw) : [];
  } catch (e) {
    atendimentos = [];
    console.error('Erro ao carregar dados:', e);
  }
}

function salvar() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(atendimentos));
}

function atualizarTotal() {
  totalEl.textContent = atendimentos.length;
}

function renderAtendimentos() {
  lista.innerHTML = '';
  if (atendimentos.length === 0) {
    const li = document.createElement('li');
    li.className = 'vazio';
    li.textContent = 'Nenhum atendimento cadastrado.';
    lista.appendChild(li);
  } else {
    atendimentos.forEach((a) => {
      const li = document.createElement('li');
      li.className = 'atendimento-item';
      li.innerHTML = `
        <div class="info">
          <div class="cliente">${escapeHtml(a.cliente)}</div>
          <div class="detalhes">${escapeHtml(a.servico)}${a.placa ? ' — Placa: ' + escapeHtml(a.placa) : ''}</div>
        </div>
        <div class="acoes">
          <button class="btn-concluir" data-id="${a.id}">Concluir</button>
        </div>
      `;
      lista.appendChild(li);
    });
  }
  atualizarTotal();
}

function addAtendimento(event) {
  event.preventDefault();
  erroEl.textContent = '';
  const cliente = inputCliente.value.trim();
  const servico = selectServico.value;
  const placa = inputPlaca.value.trim();

  if (!cliente) {
    erroEl.textContent = 'Preencha o nome do cliente.';
    inputCliente.focus();
    return;
  }
  if (!servico) {
    erroEl.textContent = 'Selecione um tipo de serviço.';
    selectServico.focus();
    return;
  }

  const novo = {
    id: Date.now(),
    cliente,
    servico,
    placa
  };
  atendimentos.push(novo);
  salvar();
  renderAtendimentos();
  form.reset();
  inputCliente.focus();
}

function concluirAtendimento(id) {
  atendimentos = atendimentos.filter(a => String(a.id) !== String(id));
  salvar();
  renderAtendimentos();
}

function handleListaClick(e) {
  const target = e.target;
  if (target.classList.contains('btn-concluir')) {
    const id = target.dataset.id;
    concluirAtendimento(id);
  }
}

function escapeHtml(text) {
  if (!text) return '';
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

form.addEventListener('submit', addAtendimento);
lista.addEventListener('click', handleListaClick);

carregar();
renderAtendimentos();
