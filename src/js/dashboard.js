document.addEventListener("DOMContentLoaded", () => {
  // Verifica se o usuário está logado
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const username = localStorage.getItem("username");

  if (!isLoggedIn) {
    // Se não estiver logado, redireciona para a página de login
    window.location.href = "index.html";
    return;
  }

  // Exibe o nome do usuário
  const usernameElement = document.getElementById("username");
  if (usernameElement && username) {
    usernameElement.textContent = username;
  }

  // Botão de logout
  const logoutButton = document.querySelector(".logout");
  if (logoutButton) {
    logoutButton.addEventListener("click", (e) => {
      e.preventDefault();
      
      // Remove os dados do localStorage
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("username");
      
      // Redireciona para a página de login
      window.location.href = "index.html";
    });
  }

  // Aplicar tema salvo (se houver)
  const savedTheme = localStorage.getItem("theme-select");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
  }
});