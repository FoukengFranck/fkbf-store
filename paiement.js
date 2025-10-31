Document.addEventListener(« DOMContentLoaded », () => {
    // Récupération des paramètres de l’URL
    Const urlParams = new URLSearchParams(window.location.search) ;
    Const produit = urlParams.get(« produit ») ;
    Const prix = urlParams.get(« prix ») ;

    If (produit && prix) {
        Document.getElementById(« produit-selectionne »).textContent = produit ;
        Document.getElementById(« prix-selectionne »).textContent = prix ;
    }

    Const formulaire = document.getElementById(« paiement-form ») ;
    Const factureSection = document.getElementById(« facture-section ») ;

    Formulaire.addEventListener(« submit », (event) => {
        Event.preventDefault() ;

        // Récupération des informations utilisateur
        Const nom = document.getElementById(« nom »).value ;
        Const prenom = document.getElementById(« prenom »).value ;
        Const telephone = document.getElementById(« telephone »).value ;
        Const adresse = document.getElementById(« adresse »).value ;

        // Remplissage de la facture
        Document.getElementById(« facture-nom »).textContent = nom ;
        Document.getElementById(« facture-prenom »).textContent = prenom ;
        Document.getElementById(« facture-telephone »).textContent = telephone ;
        Document.getElementById(« facture-adresse »).textContent = adresse ;
        Document.getElementById(« facture-produit »).textContent = produit ;
        Document.getElementById(« facture-total »).textContent = prix ;

        // Affichage de la facture
        factureSection.style.display = « block » ;

        // Masquer le formulaire après paiement
        Formulaire.style.display = « none » ;
    }) ;
}) ;

// Fonction pour imprimer la facture
Function imprimerFacture() {
    Window.print() ;
}

