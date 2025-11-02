function calcularIdade() {
  const m = parseInt(document.getElementById('m').value);
  const a = parseInt(document.getElementById('a').value);
  const b = parseInt(document.getElementById('b').value);
  const saida = document.getElementById('resultado');

  if ([m, a, b].some(isNaN)) {
    saida.textContent = 'Por favor, preencha todas as idades corretamente.';
    return;
  }

  const c = m - a - b;

  if (c < 0) {
    saida.textContent = 'Erro: a soma das idades dos filhos não pode ser maior que a de Dona Mônica.';
    return;
  }

  const maisVelho = Math.max(a, b, c);
  saida.textContent = `Idade do filho mais velho: ${maisVelho} anos.`;
}
