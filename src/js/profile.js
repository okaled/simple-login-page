document.addEventListener("DOMContentLoaded", () => {
  const username = localStorage.getItem("username");
  
  // Atualiza o nome do usuário no perfil
  const profileUsername = document.getElementById("profile-username");
  if (profileUsername && username) {
    profileUsername.textContent = username;
    
    // Atualiza também o campo de nome completo
    const fullnameInput = document.getElementById("fullname");
    if (fullnameInput) {
      fullnameInput.value = username;
    }
  }

  // Funcionalidade de editar informações pessoais
  const editBtn = document.querySelector(".edit-btn");
  const inputs = document.querySelectorAll(".info-item input");
  const cardActions = document.querySelector(".card-actions");
  const btnCancel = document.querySelector(".btn-cancel");
  const btnSave = document.querySelector(".btn-save");

  if (editBtn) {
    editBtn.addEventListener("click", () => {
      inputs.forEach(input => input.disabled = false);
      cardActions.style.display = "flex";
      editBtn.style.display = "none";
    });
  }

  if (btnCancel) {
    btnCancel.addEventListener("click", () => {
      inputs.forEach(input => input.disabled = true);
      cardActions.style.display = "none";
      editBtn.style.display = "block";
    });
  }

  if (btnSave) {
    btnSave.addEventListener("click", () => {
      // Aqui você pode adicionar lógica para salvar no localStorage ou backend
      inputs.forEach(input => input.disabled = true);
      cardActions.style.display = "none";
      editBtn.style.display = "block";
      
      // Feedback visual
      alert("Informações salvas com sucesso!");
    });
  }

  // Funcionalidade de editar bio
  const editBioBtn = document.querySelector(".edit-bio-btn");
  const bioTextarea = document.getElementById("bio");
  const bioActions = document.querySelector(".bio-actions");
  const btnCancelBio = document.querySelector(".btn-cancel-bio");
  const btnSaveBio = document.querySelector(".btn-save-bio");

  if (editBioBtn) {
    editBioBtn.addEventListener("click", () => {
      bioTextarea.disabled = false;
      bioActions.style.display = "flex";
      editBioBtn.style.display = "none";
    });
  }

  if (btnCancelBio) {
    btnCancelBio.addEventListener("click", () => {
      bioTextarea.disabled = true;
      bioActions.style.display = "none";
      editBioBtn.style.display = "block";
    });
  }

  if (btnSaveBio) {
    btnSaveBio.addEventListener("click", () => {
      bioTextarea.disabled = true;
      bioActions.style.display = "none";
      editBioBtn.style.display = "block";
      
      alert("Bio atualizada com sucesso!");
    });
  }
});