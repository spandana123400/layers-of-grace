
let cart = 0;

function addToCart() {
    cart++;

    document.getElementById("cart-count").innerText = cart;

    alert("Dress added to cart!");
}

function shopNow() {
    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}
