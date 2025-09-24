  const amigos = [];

  function adicionarAmigo() {
    const input = document.getElementById('amigo');
    const nome = input.value.trim(); // remove espaços extras

    if (!nome) {
      alert("O campo não pode ficar em branco");
      return;
    }

    if (amigos.includes(nome)) {
      alert("Esse nome já está na lista");
      input.value = '';
      return;
    }

    amigos.push(nome);
    input.value = '';
    exibirAmigos();
  }

  function exibirAmigos() {
    const lista = document.getElementById('listaAmigos');
    // monta o HTML da lista de uma vez (mais rápido)
    lista.innerHTML = amigos
      .map((nome, i) =>
        `<li>${nome} <button onclick="removerAmigo(${i})">X</button></li>`
      )
      .join('');
  }

  function removerAmigo(indice) {
    amigos.splice(indice, 1);
    exibirAmigos();
  }

  function sortearAmigo() {
    if (amigos.length === 0) {
      alert("Sua lista está vazia");
      return;
    }

    const indiceSorteado = Math.floor(Math.random() * amigos.length);
    const nomeSorteado = amigos[indiceSorteado];

    document.getElementById('resultado').textContent =
      `Amigo sorteado: ${nomeSorteado}`;
  }