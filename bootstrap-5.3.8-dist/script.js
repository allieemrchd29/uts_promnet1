const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const pesanInput = document.getElementById("pesan");

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function showError(input, message) {
  const existingError = input.parentElement.querySelector(".error-message");
  if (existingError) {
    existingError.remove();
  }

  input.classList.add("invalid");
  input.classList.remove("valid");

  const errorDiv = document.createElement("div");
  errorDiv.className = "error-message text-danger mt-1";
  errorDiv.style.fontSize = "0.875rem";
  errorDiv.textContent = message;

  input.parentElement.appendChild(errorDiv);
}

function removeError(input) {
  const existingError = input.parentElement.querySelector(".error-message");
  if (existingError) {
    existingError.remove();
  }
  input.classList.remove("invalid");
  input.classList.add("valid");
}

nameInput.addEventListener("input", function () {
  if (this.value.trim() !== "") {
    removeError(this);
  }
});

emailInput.addEventListener("input", function () {
  if (this.value.trim() !== "" && isValidEmail(this.value)) {
    removeError(this);
  }
});

pesanInput.addEventListener("input", function () {
  if (this.value.trim() !== "") {
    removeError(this);
  }
});

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let isValid = true;

  if (nameInput.value.trim() === "") {
    showError(nameInput, "Nama lengkap harus diisi!");
    isValid = false;
  } else {
    removeError(nameInput);
  }

  if (emailInput.value.trim() === "") {
    showError(emailInput, "Email harus diisi!");
    isValid = false;
  } else if (!isValidEmail(emailInput.value)) {
    showError(emailInput, "Format email tidak valid!");
    isValid = false;
  } else {
    removeError(emailInput);
  }

  if (pesanInput.value.trim() === "") {
    showError(pesanInput, "Pesan harus diisi!");
    isValid = false;
  } else {
    removeError(pesanInput);
  }

  if (isValid) {
    alert("Pesan berhasil dikirim!");
    form.reset();

    nameInput.classList.remove("valid");
    emailInput.classList.remove("valid");
    pesanInput.classList.remove("valid");
  }
});
