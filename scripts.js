// Classe Parquimetro
class Parquimetro {
  constructor(valorInserido) {
    this.valor = valorInserido;
  }

  calcular() {
    if (this.valor <= 0) {
      resultado.innerHTML = "<p>Por favor, insira um valor válido.</p>";
      return;
    } else if (this.valor < 1) {
      return {
        mensagem: "Valor insuficiente. O mínimo é R$ 1,00.",
        tempo: 0,
        troco: 0,
      };
    }

    // Regras do parquímetro:
    // R$ 1,00 = 30 minutos
    // R$ 1,75 = 60 minutos
    // R$ 3,00 = 120 minutos

    if (this.valor >= 1 && this.valor < 1.75) {
      return {
        mensagem: "Tempo calculado com sucesso.",
        tempo: 30,
        troco: (this.valor - 1).toFixed(2),
      };
    } else if (this.valor >= 1.75 && this.valor < 3) {
      return {
        mensagem: "Tempo calculado com sucesso.",
        tempo: 60,
        troco: (this.valor - 1.75).toFixed(2),
      };
    } else {
      return {
        mensagem: "Tempo calculado com sucesso.",
        tempo: 120,
        troco: (this.valor - 3).toFixed(2),
      };
    }

    //const tempoPorReal = 30;
    //const tempoTotal = Math.floor(this.valor) * tempoPorReal;
    //const troco = (this.valor % 1).toFixed(2);

    return {
      mensagem: "Tempo calculado com sucesso.",
      tempo: tempoTotal,
      troco: troco,
    };
  }
}

// Interação com a interface
const inputValor = document.getElementById("valor");
const btnCalcular = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultado");

btnCalcular.addEventListener("click", () => {
  const valorInserido = parseFloat(inputValor.value);

  if (isNaN(valorInserido)) {
    resultado.innerHTML = "<p>Por favor, insira um valor válido.</p>";
    return;
  }

  const parquimetro = new Parquimetro(valorInserido);
  const resposta = parquimetro.calcular();

  resultado.innerHTML = `
        <p><strong>${resposta.mensagem}</strong></p>
        <p>Tempo: ${resposta.tempo} minutos</p>
        <p>Troco: R$ ${resposta.troco}</p>
    `;
});

//Entrado com tecla ENTER
inputValor.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    btnCalcular.click();
  }
});
