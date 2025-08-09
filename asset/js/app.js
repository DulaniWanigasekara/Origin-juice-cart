console.log("origin juice");

let cartIcon = document.querySelector("#cart-icon");
let cart = document.querySelector(".cart");
let closeCart = document.querySelector("#close-cart");

cartIcon.onclick = () => {
    cart.classList.add("active");
};

closeCart.onclick = () => {
    cart.classList.remove("active");
};

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ready);
} else {
    ready();
}

function ready() {
    let removeCartButtons = document.getElementsByClassName("cart-remove");
    for (let button of removeCartButtons) {
        button.addEventListener("click", removeCartItems);
    }

    let quantityInputs = document.getElementsByClassName("cart-quantity");
    for (let input of quantityInputs) {
        input.addEventListener("change", quantityChanged);
    }

    let addCartButtons = document.getElementsByClassName("add-cart");
    for (let button of addCartButtons) {
        button.addEventListener("click", addCartClicked);
    }

    let buyButton = document.querySelector(".btn-buy");
    if (buyButton) {
        buyButton.addEventListener("click", buyButtonClicked);
    }
}

function buyButtonClicked() {
    let totalText = document.querySelector(".total-price").innerText;
    alert("Your order is placed.\nTotal paid: " + totalText);

    let cartContent = document.querySelector(".cart-content");
    cartContent.innerHTML = "";

    document.querySelector(".total-price").innerText = "Us$0.00";
}

function removeCartItems(event) {
    let buttonClicked = event.target;
    buttonClicked.closest(".cart-box").remove();
    updateTotal();
}

function quantityChanged(event) {
    let input = event.target;
    if (isNaN(input.value) || input.value <= 0) {
        input.value = 1;
    }
    updateTotal();
}

function addCartClicked(event) {
    let button = event.target;
    let shopProduct = button.closest(".product-box");
    let title = shopProduct.querySelector(".product-title").innerText;
    let price = shopProduct.querySelector(".price").innerText;
    let productImg = shopProduct.querySelector(".product-img").src;
    addProductToCart(title, price, productImg);
    updateTotal();
}

function addProductToCart(title, price, productImg) {
    let cartItems = document.querySelector(".cart-content");
    let cartItemsNames = cartItems.getElementsByClassName("cart-product-title");

    for (let item of cartItemsNames) {
        if (item.innerText === title) {
            alert("You have already added this item to cart");
            return;
        }
    }

    let cartShopBox = document.createElement("div");
    cartShopBox.classList.add("cart-box");
    cartShopBox.innerHTML = `
        <img src="${productImg}" alt="" class="cart-img">
        <div class="detail-box">
            <div class="cart-product-title">${title}</div>
            <div class="cart-price">${price}</div>
            <input type="number" value="1" class="cart-quantity">
        </div>
        <i class='bx bxs-trash-alt cart-remove'></i>
    `;

    cartItems.appendChild(cartShopBox);

    cartShopBox.querySelector(".cart-remove").addEventListener("click", removeCartItems);
    cartShopBox.querySelector(".cart-quantity").addEventListener("change", quantityChanged);
}

function updateTotal() {
    let cartContent = document.querySelector(".cart-content");
    let cartBoxes = cartContent.getElementsByClassName("cart-box");
    let total = 0;

    for (let cartBox of cartBoxes) {
        let priceElement = cartBox.querySelector(".cart-price");
        let quantityElement = cartBox.querySelector(".cart-quantity");
        let priceText = priceElement.innerText;
        let price = parseFloat(priceText.replace(/[^0-9.]/g, ""));
        let quantity = parseInt(quantityElement.value);

        if (!isNaN(price)) {
            total += price * quantity;
        }
    }

    document.querySelector(".total-price").innerText = "Us$" + total.toFixed(2);
}