document.addEventListener("DOMContentLoaded", () => {
  // Elementos
  const settingsTabs = document.querySelectorAll(".settings-tab");
  const settingsPanels = document.querySelectorAll(".settings-panel");
  const toggles = document.querySelectorAll('.toggle input[type="checkbox"]');
  const selects = document.querySelectorAll("select");
  
  // Carregar tema salvo ao iniciar
  loadTheme();
  
  // Carregar configurações salvas
  loadSettings();

  // Navegação entre abas
  settingsTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const targetTab = tab.dataset.tab;
      
      settingsTabs.forEach(t => t.classList.remove("active"));
      settingsPanels.forEach(p => p.classList.remove("active"));
      
      tab.classList.add("active");
      document.getElementById(targetTab).classList.add("active");
    });
  });

  // Tema - aplicar imediatamente ao mudar
  const themeSelect = document.getElementById("theme-select");
  if (themeSelect) {
    themeSelect.addEventListener("change", () => {
      const theme = themeSelect.value;
      applyTheme(theme);
      localStorage.setItem("theme-select", theme);
      showNotification(`Tema ${theme === 'dark' ? 'escuro' : theme === 'light' ? 'claro' : 'automático'} aplicado!`);
    });
  }

  // Animações - toggle
  const animationsToggle = document.getElementById("animations-toggle");
  if (animationsToggle) {
    animationsToggle.addEventListener("change", () => {
      const enabled = animationsToggle.checked;
      if (enabled) {
        document.body.style.removeProperty('--animation-duration');
      } else {
        document.body.style.setProperty('--animation-duration', '0s');
      }
      localStorage.setItem("animations-toggle", enabled);
      showNotification(`Animações ${enabled ? 'ativadas' : 'desativadas'}!`);
    });
  }

  // Tamanho da fonte
  const fontSizeSelect = document.getElementById("font-size-select");
  if (fontSizeSelect) {
    fontSizeSelect.addEventListener("change", () => {
      const size = fontSizeSelect.value;
      applyFontSize(size);
      localStorage.setItem("font-size-select", size);
      showNotification(`Tamanho da fonte alterado para ${size}!`);
    });
  }

  // Sidebar compacta
  const compactSidebar = document.getElementById("compact-sidebar");
  if (compactSidebar) {
    compactSidebar.addEventListener("change", () => {
      const isCompact = compactSidebar.checked;
      const sidebar = document.querySelector(".sidebar");
      if (sidebar) {
        sidebar.style.width = isCompact ? "80px" : "250px";
      }
      localStorage.setItem("compact-sidebar", isCompact);
      showNotification(`Sidebar ${isCompact ? 'compacta' : 'normal'}!`);
    });
  }

  // Salvar configurações de conta
  document.getElementById("save-account")?.addEventListener("click", () => {
    const username = document.getElementById("username-input").value;
    const email = document.getElementById("email-input").value;
    
    if (username) {
      localStorage.setItem("username", username);
    }
    if (email) {
      localStorage.setItem("email", email);
    }
    
    showNotification("Configurações salvas com sucesso!");
  });

  // Toggle switches - salvar estado
  toggles.forEach(toggle => {
    // Ignora os que já têm handlers específicos
    if (toggle.id === "animations-toggle" || toggle.id === "compact-sidebar") return;
    
    toggle.addEventListener("change", () => {
      const settingId = toggle.id;
      const isChecked = toggle.checked;
      localStorage.setItem(settingId, isChecked);
      showNotification(`Configuração atualizada!`);
    });
  });

  // Selects - salvar estado
  selects.forEach(select => {
    // Ignora os que já têm handlers específicos
    if (select.id === "theme-select" || select.id === "font-size-select") return;
    
    select.addEventListener("change", () => {
      const settingId = select.id;
      const value = select.value;
      localStorage.setItem(settingId, value);
      showNotification("Configuração atualizada!");
    });
  });

  // Limpar dados
  document.getElementById("clear-data")?.addEventListener("click", () => {
    if (confirm("Tem certeza que deseja limpar todos os dados? Esta ação não pode ser desfeita.")) {
      localStorage.clear();
      showNotification("Todos os dados foram apagados!");
      setTimeout(() => {
        window.location.href = "index.html";
      }, 2000);
    }
  });

  // Excluir conta
  document.getElementById("delete-account")?.addEventListener("click", () => {
    const confirmation = prompt("Digite 'EXCLUIR' para confirmar a exclusão da conta:");
    if (confirmation === "EXCLUIR") {
      localStorage.clear();
      alert("Conta excluída com sucesso!");
      window.location.href = "index.html";
    }
  });

  // Exportar dados
  document.getElementById("export-data")?.addEventListener("click", () => {
    const data = {
      username: localStorage.getItem("username"),
      tasks: JSON.parse(localStorage.getItem("tasks") || "[]"),
      settings: getAllSettings()
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement("a");
    link.href = url;
    link.download = `backup-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    showNotification("Dados exportados com sucesso!");
  });

  // Importar dados
  document.getElementById("import-data")?.addEventListener("click", () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";
    
    input.onchange = (e) => {
      const file = e.target.files[0];
      const reader = new FileReader();
      
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target.result);
          
          if (data.username) localStorage.setItem("username", data.username);
          if (data.tasks) localStorage.setItem("tasks", JSON.stringify(data.tasks));
          if (data.settings) {
            Object.keys(data.settings).forEach(key => {
              localStorage.setItem(key, data.settings[key]);
            });
          }
          
          showNotification("Dados importados com sucesso!");
          setTimeout(() => location.reload(), 1500);
        } catch (error) {
          alert("Erro ao importar dados. Arquivo inválido.");
        }
      };
      
      reader.readAsText(file);
    };
    
    input.click();
  });

  // Calcular armazenamento usado
  calculateStorage();

  // Funções auxiliares
  function loadSettings() {
    const username = localStorage.getItem("username");
    const email = localStorage.getItem("email");
    
    if (username) {
      const usernameInput = document.getElementById("username-input");
      if (usernameInput) usernameInput.value = username;
    }
    if (email) {
      const emailInput = document.getElementById("email-input");
      if (emailInput) emailInput.value = email;
    }
    
    // Carregar toggles
    toggles.forEach(toggle => {
      const saved = localStorage.getItem(toggle.id);
      if (saved !== null) {
        toggle.checked = saved === "true";
      }
    });
    
    // Carregar selects
    selects.forEach(select => {
      const saved = localStorage.getItem(select.id);
      if (saved) {
        select.value = saved;
      }
    });

    // Aplicar configurações salvas
    const savedFontSize = localStorage.getItem("font-size-select");
    if (savedFontSize) {
      applyFontSize(savedFontSize);
    }

    const savedAnimations = localStorage.getItem("animations-toggle");
    if (savedAnimations === "false") {
      document.body.style.setProperty('--animation-duration', '0s');
    }

    const savedCompactSidebar = localStorage.getItem("compact-sidebar");
    if (savedCompactSidebar === "true") {
      const sidebar = document.querySelector(".sidebar");
      if (sidebar) sidebar.style.width = "80px";
    }
  }

  function loadTheme() {
    const savedTheme = localStorage.getItem("theme-select") || "light";
    applyTheme(savedTheme);
  }

  function applyTheme(theme) {
    const body = document.body;
    
    if (theme === "dark") {
      body.classList.add("dark-theme");
    } else if (theme === "light") {
      body.classList.remove("dark-theme");
    } else if (theme === "auto") {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      if (prefersDark) {
        body.classList.add("dark-theme");
      } else {
        body.classList.remove("dark-theme");
      }
    }
  }

  function applyFontSize(size) {
    const body = document.body;
    body.classList.remove("font-small", "font-medium", "font-large");
    
    switch(size) {
      case "small":
        body.classList.add("font-small");
        body.style.fontSize = "14px";
        break;
      case "large":
        body.classList.add("font-large");
        body.style.fontSize = "18px";
        break;
      default:
        body.classList.add("font-medium");
        body.style.fontSize = "16px";
    }
  }

  function getAllSettings() {
    const settings = {};
    const keys = Object.keys(localStorage);
    keys.forEach(key => {
      if (!key.includes("tasks") && !key.includes("username") && !key.includes("email")) {
        settings[key] = localStorage.getItem(key);
      }
    });
    return settings;
  }

  function calculateStorage() {
    let total = 0;
    for (let key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        total += localStorage[key].length + key.length;
      }
    }
    
    const sizeInKB = (total / 1024).toFixed(2);
    const storageInfo = document.getElementById("storage-info");
    if (storageInfo) {
      storageInfo.textContent = `${sizeInKB} KB de dados armazenados`;
    }
  }

  function showNotification(message) {
    const notification = document.createElement("div");
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 15px 25px;
      border-radius: 8px;
      box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
      z-index: 10000;
      animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.animation = "slideOut 0.3s ease";
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }
});

// Adicionar animações ao CSS global
const style = document.createElement("style");
style.textContent = `
  @keyframes slideIn {
    from { transform: translateX(400px); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(400px); opacity: 0; }
  }
`;
document.head.appendChild(style);