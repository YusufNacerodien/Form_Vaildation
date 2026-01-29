const form = document.getElementById("signup-form");
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const confirmPasswordInput = document.getElementById("confirm-password");

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const passwordError = document.getElementById("password-error");
    const confirmPasswordError = document.getElementById("confirm-password-error");

    function validateName() {
      if (nameInput.value.trim() === "") {
        nameError.textContent = "Full name is required.";
        nameInput.classList.add("invalid");
        nameInput.classList.remove("valid");
        return false;
      }
      nameError.textContent = "";
      nameInput.classList.add("valid");
      nameInput.classList.remove("invalid");
      return true;
    }

    function validateEmail() {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim()) {
        emailError.textContent = "Email is required.";
        emailInput.classList.add("invalid");
        emailInput.classList.remove("valid");
        return false;
      } else if (!emailPattern.test(emailInput.value.trim())) {
        emailError.textContent = "Enter a valid email.";
        emailInput.classList.add("invalid");
        emailInput.classList.remove("valid");
        return false;
      }
      emailError.textContent = "";
      emailInput.classList.add("valid");
      emailInput.classList.remove("invalid");
      return true;
    }

    function validatePassword() {
      if (passwordInput.value.length < 8) {
        passwordError.textContent = "Password must be at least 8 characters.";
        passwordInput.classList.add("invalid");
        passwordInput.classList.remove("valid");
        return false;
      }
      passwordError.textContent = "";
      passwordInput.classList.add("valid");
      passwordInput.classList.remove("invalid");
      return true;
    }

    function validateConfirmPassword() {
      if (confirmPasswordInput.value !== passwordInput.value) {
        confirmPasswordError.textContent = "Passwords do not match.";
        confirmPasswordInput.classList.add("invalid");
        confirmPasswordInput.classList.remove("valid");
        return false;
      }
      confirmPasswordError.textContent = "";
      confirmPasswordInput.classList.add("valid");
      confirmPasswordInput.classList.remove("invalid");
      return true;
    }

    [nameInput, emailInput, passwordInput, confirmPasswordInput].forEach((input) => {
      input.addEventListener("input", () => {
        switch (input) {
          case nameInput: validateName(); break;
          case emailInput: validateEmail(); break;
          case passwordInput: validatePassword(); break;
          case confirmPasswordInput: validateConfirmPassword(); break;
        }
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const isFormValid = validateName() && validateEmail() && validatePassword() && validateConfirmPassword();

      if (isFormValid) {
        alert("Form submitted successfully!");
        form.reset();
        [nameInput, emailInput, passwordInput, confirmPasswordInput].forEach((input) => input.classList.remove("valid"));
      }
    });
