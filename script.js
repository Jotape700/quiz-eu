document.querySelector("form").addEventListener("submit", function (event) {
  event.preventDefault();

  let pontos = 0;

  const respostasCorretas = {
    cor: "azul",
    filme: "star wars",
    hobby: "futebol",
    doce: "sorvete",
    comida: "pizza",
    pais: "espanha",
    jogador: "cristiano"
  };

  for (let pergunta in respostasCorretas) {
    const respostaUsuario = document.querySelector(
      `input[name="${pergunta}"]:checked`
    );

    if (respostaUsuario && respostaUsuario.value === respostasCorretas[pergunta]) {
      pontos += 10;
    }
  }

  const mensagem = document.querySelector("textarea").value;

  localStorage.setItem(
    "resultadoQuiz",
    JSON.stringify({ pontos, mensagem })
  );

  window.location.href = "resultado.html";
});
