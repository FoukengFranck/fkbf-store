function displayCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) ||[];
    let cartList = document.getElementById("cart-list");
    let totalPrice = document.getElementById("total-price");
    let total = 0;

    cartList.innerHTML ="";
    cart.forEach((item, index) => {
        total += item.price;
        cartList.innerHTML += `<li>${item.product} - $ {item.price}€  <button onclick="removeFrom Cart(${index})">×</button></li>`;
    });

    totalPrice.textContent = "Total :"+ total + "€"; localStorage.setItem("totalPrice", total);
}

function removeFrom Cart(index){
    let cart = JSON.parse(localStorage.getItem("cart"));
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

function clearCart(){
    localStorage.removeItem("cart");
    displayCart();
}

function goToPayment(){
    window.location.href="paiement.html";
}

displayCart();