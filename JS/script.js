
// 1. TIME-BASED GREETING

let today = new Date();
let hour = today.getHours();

let greeting = "";

if (hour < 12) {
    greeting = "Good Morning! Welcome to our boutique.";
}
else if (hour < 17) {
    greeting = "Good Afternoon! Explore our beautiful dresses.";
}
else {
    greeting = "Good Evening! Discover your favourite style.";
}

document.getElementById("greeting").innerText = greeting;


// 2. AUTOMATIC FOOTER YEAR

let year = new Date().getFullYear();

document.getElementById("current-year").innerText = year;


// 3. DARK AND LIGHT THEME TOGGLE

let themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeButton.innerText = "Light Mode";
    }
    else {
        themeButton.innerText = "Dark Mode";
    }

});


// 4. PRODUCTS GENERATED USING ARRAY AND LOOP

let products = [

    {
        name: "Girls Party Dress",
        price: 499,
        description: "Beautiful party dress for little girls.",
        image: "images/girl1.jpg",
        category: "Girls"
    },

    {
        name: "Floral Frock",
        price: 599,
        description: "Lovely floral frock for special occasions.",
        image: "images/girl2.jpg",
        category: "Girls"
    },

    {
        name: "Elegant Party Wear",
        price: 999,
        description: "Stylish party wear for women.",
        image: "images/women.jpg",
        category: "Women"
    },

    {
        name: "Traditional Dress",
        price: 1299,
        description: "Beautiful traditional outfit.",
        image: "images/women2.jpg",
        category: "Women"
    },

    {
        name: "Casual Wear",
        price: 699,
        description: "Comfortable dress for everyday use.",
        image: "images/casual1.jpeg",
        category: "Casual"
    },

    {
        name: "Party Collection",
        price: 1499,
        description: "Elegant outfit for special events.",
        image: "images/party1.jpeg",
        category: "Party"
    }

];

let productList = document.getElementById("product-list");

for (let i = 0; i < products.length; i++) {

    let product = products[i];

    let card = document.createElement("article");

    card.className = "product-card";

    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">

        <h3>${product.name}</h3>

        <p>${product.description}</p>

        <p><strong>Price: ₹${product.price}</strong></p>

        <p>Category: ${product.category}</p>

        <button type="button" class="add-cart"
                data-index="${i}">
            Add to Cart
        </button>
    `;

    productList.appendChild(card);

}


// 5. ADD TO CART FUNCTIONALITY

let cart = 0;

let cartCount = document.getElementById("cart-count");

let cartMessage = document.getElementById("cart-message");

productList.addEventListener("click", function (event) {

    if (event.target.classList.contains("add-cart")) {

        let index = Number(event.target.dataset.index);

        let selectedProduct = products[index];

        cart++;

        cartCount.innerText = cart;

        cartMessage.innerText =
            selectedProduct.name + " added to your cart!";

    }

});


// SHOP NOW BUTTON

let shopButton = document.getElementById("shop-now");

shopButton.addEventListener("click", function () {

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });

});


// 6. ENQUIRY FORM VALIDATION

let enquiryForm = document.getElementById("enquiry-form");

let formError = document.getElementById("form-error");

enquiryForm.addEventListener("submit", function (event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    let message = document.getElementById("message").value.trim();

    // Name must contain at least 3 characters

    if (name.length < 3) {

        formError.innerText =
            "Name must contain at least 3 characters.";

        return;
    }

    // Check valid email

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formError.innerText =
            "Please enter a valid email address.";

        return;
    }

    // Message must contain at least 10 characters

    if (message.length < 10) {

        formError.innerText =
            "Message must contain at least 10 characters.";

        return;
    }

    formError.innerText =
        "Thank you " + name + "! Your enquiry is valid.";

    enquiryForm.reset();

});


// 7. BACK TO TOP BUTTON AFTER 300PX

let backButton = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        backButton.style.display = "block";

    }
    else {

        backButton.style.display = "none";

    }

});

backButton.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// 8. WELCOME ALERT

alert("Welcome to Layers of Grace Boutique! Dress Dreams. Wear Elegance.");


// CONFIRMATION BEFORE OPENING EXTERNAL LINKS

let externalLinks = document.querySelectorAll(
    'a[target="_blank"]'
);

externalLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        let answer = confirm(
            "Do you want to open this external link?"
        );

        if (!answer) {

            event.preventDefault();

        }

    });

});
// Background Music Controls

let music = document.getElementById("background-music");

document.getElementById("music-on").addEventListener("click", function() {
    music.play();
});

document.getElementById("music-off").addEventListener("click", function() {
    music.pause();
});
