const apiUrl = '/usuario';

const idInput = document.getElementById('id');
const nomeInput = document.getElementById('nome');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const messageEl = document.getElementById('message');
const resultEl = document.getElementById('result');
const createBtn = document.getElementById('createBtn');
const searchBtn = document.getElementById('searchBtn');
const updateBtn = document.getElementById('updateBtn');
const deleteBtn = document.getElementById('deleteBtn');

createBtn.addEventListener('click', async () => {
  const payload = buildPayload();
  if (!payload.email || !payload.nome) {
    setMessage('Email e nome são obrigatórios para criar.', true);
    return;
  }

  await sendRequest(apiUrl, 'POST', payload, 'Usuário criado com sucesso.');
});

searchBtn.addEventListener('click', async () => {
  const email = emailInput.value.trim();
  if (!email) {
    setMessage('Informe um email para buscar.', true);
    return;
  }

  await sendRequest(`${apiUrl}?email=${encodeURIComponent(email)}`, 'GET', null, null);
});

updateBtn.addEventListener('click', async () => {
  const id = idInput.value.trim();
  if (!id) {
    setMessage('Informe o ID do usuário para atualizar.', true);
    return;
  }

  const payload = buildPayload();
  await sendRequest(`${apiUrl}?id=${encodeURIComponent(id)}`, 'PUT', payload, 'Usuário atualizado com sucesso.');
});

deleteBtn.addEventListener('click', async () => {
  const email = emailInput.value.trim();
  if (!email) {
    setMessage('Informe um email para deletar.', true);
    return;
  }

  await sendRequest(`${apiUrl}?email=${encodeURIComponent(email)}`, 'DELETE', null, 'Usuário deletado com sucesso.');
});

function buildPayload() {
  return {
    nome: nomeInput.value.trim() || null,
    email: emailInput.value.trim() || null,
    phone: phoneInput.value.trim() || null,
  };
}

async function sendRequest(url, method, payload, successMessage) {
  try {
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    if (payload) {
      options.body = JSON.stringify(payload);
    }

    const response = await fetch(url, options);

    if (!response.ok) {
      const errorText = await getErrorText(response);
      throw new Error(errorText || `${response.status} ${response.statusText}`);
    }

    if (method === 'GET') {
      const data = await response.json();
      setMessage('Usuário encontrado.');
      showResult(data);
      populateForm(data);
      return;
    }

    setMessage(successMessage || 'Operação concluída com sucesso.');
    showResult({ status: response.status, url });
  } catch (error) {
    setMessage(error.message, true);
    showResult({ error: error.message });
  }
}

function setMessage(text, isError = false) {
  messageEl.textContent = text;
  messageEl.style.background = isError ? '#fde2e2' : '#e0f2fe';
  messageEl.style.color = isError ? '#991b1b' : '#0369a1';
}

function showResult(data) {
  resultEl.textContent = JSON.stringify(data, null, 2);
}

function populateForm(user) {
  idInput.value = user.id || '';
  nomeInput.value = user.nome || '';
  emailInput.value = user.email || '';
  phoneInput.value = user.phone || '';
}
