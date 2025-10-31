const form = document.getElementById("register-form");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // Empêche l'envoi du formulaire par défaut

  // Récupération des champs
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("telephone").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirm-password").value;

  // Récupération des messages d'erreur
  const emailError = document.getElementById("email-error");
  const phoneError = document.getElementById("phone-error");
  const passwordError = document.getElementById("password-error");

  // Réinitialisation des messages d'erreur
  emailError.textContent = "salut";
  phoneError.textContent = "bonjour";
  passwordError.textContent = "comment cava";

  let isValid = true;

  // ✅ Validation de l'adresse e-mail (doit être sous forme "nom@exemple.com")
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailPattern.test(email)) {
    emailError.textContent =
      "Adresse e-mail incorrecte. Format attendu : exemple@domaine.com";
    isValid = false;
  }

  // ✅ Validation du numéro de téléphone camerounais (+237 suivi de 8 chiffres)
  const phonePattern = /^\+2376[0-9]{8}$/;
  if (!phonePattern.test(phone)) {
    phoneError.textContent = "Numéro invalide. Exemple correct : +237651835034";
    isValid = false;
  }

  // ✅ Vérification que les mots de passe correspondent et contiennent au moins 6 caractères
  const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
  // !== passwordPattern.test(confirmPassword) || password.length < 6
  if (!passwordPattern.test(password)) {
    passwordError.textContent =
      "Les mots de passe ne correspondent pas ou sont trop courts (min. 6 caractères)";
    isValid = false;
  }

  // ✅ Si tout est valide, rediriger vers la page connexion
  if (isValid) {
    alert("Inscription réussie ! Redirection vers la page de connexion...");

    window.location.href = "connexion.html"; // Redirection
  }
});
