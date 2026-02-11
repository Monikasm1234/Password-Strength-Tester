const passwordInput = document.getElementById("password");
const strengthIndicator = document.getElementById("strength-indicator");
const strengthText = document.getElementById("strength-text");
const visibilityToggle = document.getElementById("visibility-toggle");
const suggestionsBox = document.getElementById("suggestions-box");
const suggestionsList = document.getElementById("suggestions-list");
const modal = document.getElementById("password-strength-modal");
const closeModal = document.getElementById("modal-close");

// Toggle password visibility
visibilityToggle.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text"; // Show password
    visibilityToggle.textContent = "🙈"; // Change icon to 'hidden' eye
  } else {
    passwordInput.type = "password"; // Hide password
    visibilityToggle.textContent = "👁️"; // Change icon to 'visible' eye
  }
});

// Listen for password input to calculate strength and show suggestions
passwordInput.addEventListener("input", () => {
  const password = passwordInput.value;
  const strength = getPasswordStrength(password);

  // Reset all indicators
  const spans = strengthIndicator.querySelectorAll("span");
  spans.forEach((span) => span.className = "");

  // Set strength indicators based on the password strength
  if (strength === "Weak") {
    spans[0].classList.add("active");
    strengthText.textContent = "Weak";
    strengthText.style.color = "#ff4d4d";
  } else if (strength === "Medium") {
    spans[0].classList.add("medium");
    spans[1].classList.add("medium");
    strengthText.textContent = "Medium";
    strengthText.style.color = "#ffc107";
  } else if (strength === "Strong") {
    spans[0].classList.add("strong");
    spans[1].classList.add("strong");
    spans[2].classList.add("strong");
    strengthText.textContent = "Strong";
    strengthText.style.color = "#4caf50";
  } else if (strength === "Very Strong") {
    spans[0].classList.add("strong");
    spans[1].classList.add("strong");
    spans[2].classList.add("strong");
    spans[3].classList.add("strong");
    strengthText.textContent = "Very Strong";
    strengthText.style.color = "#008000";
    
    // Show the modal for very strong password
    modal.style.display = "block";
  } else {
    strengthText.textContent = "";
  }

  // Show or hide suggestions box based on password strength
  updateSuggestions(password);
});

// Password strength calculation
function getPasswordStrength(password) {
  let strength = 0;

  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[a-z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[\W_]/.test(password)) strength++;

  if (strength <= 2) return "Weak";
  if (strength === 3) return "Medium";
  if (strength === 4) return "Strong";
  if (strength === 5) return "Very Strong";
}

// Update the suggestions based on password strength
function updateSuggestions(password) {
  const suggestions = suggestionsList.querySelectorAll("li");
  
  // Reset all suggestions styles
  suggestions.forEach((li) => li.classList.remove("valid", "invalid"));

  // Check each suggestion
  if (password.length >= 8) {
    suggestions[0].classList.add("valid");
  } else {
    suggestions[0].classList.add("invalid");
  }

  if (/[A-Z]/.test(password)) {
    suggestions[1].classList.add("valid");
  } else {
    suggestions[1].classList.add("invalid");
  }

  if (/[0-9]/.test(password)) {
    suggestions[2].classList.add("valid");
  } else {
    suggestions[2].classList.add("invalid");
  }

  if (/[\W_]/.test(password)) {
    suggestions[3].classList.add("valid");
  } else {
    suggestions[3].classList.add("invalid");
  }

  // Show suggestions box if the password is being typed
  suggestionsBox.style.display = password.length > 0 ? "block" : "none";
}

// Close the modal when the user clicks the close button
closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});
