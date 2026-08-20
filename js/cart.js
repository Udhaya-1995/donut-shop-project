let cart = [];


/* ================= ADD PRODUCT ================= */

function addToCart(productId) {

    const product =
        products.find(
            item => item.id === productId
        );

    if (!product) return;

    cart.push({

        id: Date.now(),

        name: product.name,

        price: product.price

    });

    updateCart();

    showMessage(
        `${product.name} added to cart 🛒`
    );
}


/* ================= ADD COMBO ================= */

function addCombo(name, price) {

    cart.push({

        id: Date.now(),

        name: name,

        price: Number(price)

    });

    updateCart();

    showMessage(
        `${name} added to cart 🛒`
    );
}


/* ================= REMOVE ================= */

function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();

}


/* ================= UPDATE CART ================= */

function updateCart() {

    const cartCount =
        document.getElementById("cartCount");

    const cartItems =
        document.getElementById("cartItems");

    const cartTotal =
        document.getElementById("cartTotal");


    cartCount.textContent =
        cart.length;


    let total = 0;

    cartItems.innerHTML = "";


    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p style="text-align:center;">
                Your cart is empty.
            </p>
        `;

    }


    cart.forEach((item, index) => {

        total += item.price;

        cartItems.innerHTML += `

            <div class="cart-item">

                <div>

                    <strong>
                        ${item.name}
                    </strong>

                    <p>
                        ₹${item.price}
                    </p>

                </div>

                <button
                    onclick="removeFromCart(${index})">

                    Remove

                </button>

            </div>

        `;

    });


    cartTotal.textContent = total;

}


/* ================= CHECKOUT ================= */

function checkout() {

    if (cart.length === 0) {

        alert(
            "Your cart is empty."
        );

        return;

    }

    alert(
        "Thank you! Please complete the booking form to confirm your order."
    );

    document
        .getElementById("cartModal")
        .classList.remove("show");

    document
        .getElementById("orderForm")
        ?.scrollIntoView({
            behavior: "smooth"
        });

}


/* ================= MESSAGE ================= */

function showMessage(message) {

    const messageBox =
        document.createElement("div");

    messageBox.textContent =
        message;

    messageBox.style.position =
        "fixed";

    messageBox.style.bottom =
        "30px";

    messageBox.style.right =
        "30px";

    messageBox.style.background =
        "#ec4899";

    messageBox.style.color =
        "white";

    messageBox.style.padding =
        "15px 20px";

    messageBox.style.borderRadius =
        "10px";

    messageBox.style.zIndex =
        "5000";

    document.body.appendChild(
        messageBox
    );

    setTimeout(() => {

        messageBox.remove();

    }, 2500);

}