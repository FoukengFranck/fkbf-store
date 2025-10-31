document.addEventListener("DOMContentLoaded", function () {
  // Sélection du formulaire
  const form = document.getElementById("register-form");

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // Empêche l'envoi du formulaire si erreur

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
    emailError.textContent = "";
    phoneError.textContent = "";
    passwordError.textContent = "";

    let isValid = true;

    // 🔍 Validation de l'adresse e-mail (doit contenir "franckbavel@gmail.com")
    if (email !== "franckbavel@gmail.com") {
      emailError.textContent = "Adresse e-mail incorrecte. Utilisez : franckbavel@gmail.com";
      isValid = false;
    }

    // 🔍 Validation du numéro de téléphone (Cameroun, ex: "+237651835034")
    const phonePattern = /^\+2376[0-9]{8}$/; // Commence par +237 et suit le format standard
    if (!phonePattern.test(phone)) {
      phoneError.textContent = "Numéro invalide. Utilisez : +237651835034";
      isValid = false;
    }

    // 🔍 Vérification que les mots de passe correspondent
    if (password !== confirmPassword || password.length < 6) {
      passwordError.textContent = "Les mots de passe ne correspondent pas ou sont trop courts (min. 6 caractères)";
      isValid = false;
    }

    // 🚀 Si tout est valide, rediriger vers la page de connexion
    if (isValid) {
      alert("Inscription réussie ! Redirection vers la page de connexion...");
      window.location.href = "connexion.html"; // Assure-toi que la page connexion.html existe
    }
  });
});
