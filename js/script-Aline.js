document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");
  const emailInput = document.getElementById("emailInput");
  const passwordInput = document.getElementById("passwordInput");
  const togglePasswordBtn = document.getElementById("togglePasswordBtn");
  const loginAlert = document.getElementById("loginAlert");
  const submitBtn = document.getElementById("submitBtn");

  // Elementos do Modal de Recuperação
  const forgotPasswordLink = document.getElementById("forgotPasswordLink");
  const recoveryModalEl = document.getElementById("recoveryModal");
  const sendRecoveryBtn = document.getElementById("sendRecoveryBtn");
  const recoveryEmail = document.getElementById("recoveryEmail");
  const recoveryFeedback = document.getElementById("recoveryFeedback");

  // Instância do Modal (Bootstrap 5.0.2)
  const recoveryModal = recoveryModalEl ? new bootstrap.Modal(recoveryModalEl) : null;

  // 1. Alternar visibilidade da senha
  if (togglePasswordBtn && passwordInput) {
    togglePasswordBtn.addEventListener("click", function () {
      const isPassword = passwordInput.getAttribute("type") === "password";
      passwordInput.setAttribute("type", isPassword ? "text" : "password");
      togglePasswordBtn.textContent = isPassword ? "Ocultar" : "Mostrar";
    });
  }

  // 2. Abrir modal de recuperação de senha
  if (forgotPasswordLink && recoveryModal) {
    forgotPasswordLink.addEventListener("click", function (event) {
      event.preventDefault();
      recoveryFeedback.classList.add("d-none");
      recoveryEmail.value = emailInput.value.trim();
      recoveryModal.show();
    });
  }

  // 3. Simulação de envio de recuperação de senha
  if (sendRecoveryBtn) {
    sendRecoveryBtn.addEventListener("click", function () {
      const emailVal = recoveryEmail.value.trim();
      recoveryFeedback.classList.remove("d-none", "text-danger", "text-success");

      if (!emailVal || !emailVal.includes("@")) {
        recoveryFeedback.textContent = "Informe um endereço de e-mail institucional válido.";
        recoveryFeedback.classList.add("text-danger");
        return;
      }

      recoveryFeedback.textContent = "Instruções enviadas para " + emailVal + ". Verifique sua caixa de entrada.";
      recoveryFeedback.classList.add("text-success");
    });
  }

  // 4. Validação e submissão do formulário de login
  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();
      event.stopPropagation();

      // Oculta alertas anteriores
      loginAlert.classList.add("d-none");

      // Validação nativa do Bootstrap 5.0.2
      if (!loginForm.checkValidity()) {
        loginForm.classList.add("was-validated");
        return;
      }

      loginForm.classList.add("was-validated");

      // Estado de carregamento no botão
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = "Autenticando...";

      const email = emailInput.value.trim();
      const password = passwordInput.value;

      // Simulação de autenticação para o ambiente Kyvora
      setTimeout(function () {
        if (email && password.length >= 6) {
          // Armazena sessão simulada para uso nas telas internas
          sessionStorage.setItem("kyvora_user_email", email);
          // Redireciona para o menu do gestor conforme estrutura do projeto
          window.location.href = "menugestor.html";
        } else {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
          loginAlert.textContent = "Credenciais inválidas. Verifique seu e-mail e senha.";
          loginAlert.classList.remove("d-none");
        }
      }, 600);
    });
  }
});
