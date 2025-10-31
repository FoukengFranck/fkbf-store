document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("login-form");

    form.addEventListener("submit", function (event) {
        event.preventDefault(); // Empêche l'envoi du formulaire par défaut

        // Récupération des champs
        const identifier = document.getElementById("identifier").value.trim();
        const password = document.getElementById("password").value.trim();

        // Simuler la validation
        let isValid = true;

        // Vérification que l'identifiant (email ou téléphone) et le mot de passe sont valides
        if (!identifier || !password) {
            alert("Tous les champs sont obligatoires.");
            isValid = false;
        }

        // Si les données sont valides, redirection vers la page des produits
        if (isValid) {
            // Ici, tu pourrais ajouter une logique pour vérifier les identifiants en backend
            alert("Bienvenue chez FKBF Store");

            // Redirection vers la page des produits
            window.location.href = "produit.html"; // Remplace "produits.html" par la page de produits réelle
        }
    });
});
