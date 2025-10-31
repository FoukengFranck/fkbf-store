/*function redirectToPayPage(productName) {
    // Stocker le nom du produit dans le localStorage pour la page de paiement
    localStorage.setItem('productName', productName);

    // Redirection vers la page de paiement
    window.location.href = "paiement.html";
}*/

/*document.addEventListener("DOMContentLoaded",()=>{
    const product = document.querySelectorAll(".product img");
    const buyButtons = 
    document.querySelectorAll(".buy-btn");

    product.forEach(img =>{
        img.addEventListener("mouseover", ()=>{
            img.style.transform = "scale(1.1) rotateY(10deg)"
        });

        img.addEventListener("mouseleave",() =>{
            img.style.transform = "scale(1) rotateY(0)"
        });
    });

    
})*/

function addToCart(product, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) ||[];
     cart.push({product, price});
     localStorage.setItem("cart", JSON.stringify(cart));
     alert(product + "ajouter au panier !");
}
