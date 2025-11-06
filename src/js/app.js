document.addEventListener("DOMContentLoaded", () => {
  const loginButton = document.querySelector(".cssbuttons-io-button");
  const inputs = document.querySelectorAll(".form-control input");

  // Função que realiza o login
  const performLogin = () => {
    const username = inputs[0].value;
    const password = inputs[1].value;

    if (username && password) {
      // Adiciona classe de animação
      document.body.classList.add("transitioning");
      loginButton.classList.add("expanding");

      // Salva dados e redireciona após a animação
      setTimeout(() => {
        localStorage.setItem("username", username);
        localStorage.setItem("isLoggedIn", "true");
        window.location.href = "dashboard.html";
      }, 1000); // 1 segundo para a animação completar
    } else {
      alert("Por favor, preencha todos os campos!");
    }
  };

  // Login ao clicar no botão
  if (loginButton) {
    loginButton.addEventListener("click", (e) => {
      e.preventDefault();
      performLogin();
    });
  }

  // Login ao pressionar Enter em qualquer input
  inputs.forEach(input => {
    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        performLogin();
      }
    });
  });
});