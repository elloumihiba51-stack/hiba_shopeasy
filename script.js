const products = [

    {
        id: 1,
        name: "Smartphone",
        price: 850,
        category: "electronique",
        image: "📱"
    },
 {
        id: 2,
        name: "Ordinateur",
        price: 1800,
        category: "electronique",
        image: "💻"
    },

    {
        id: 3,
        name: "Casque Bluetooth",
        price: 120,
        category: "electronique",
        image: "🎧"
    },

    {
        id: 4,
        name: "T-shirt",
        price: 45,
        category: "vetements",
        image: "👕"
    },

    {
        id: 5,
        name: "Chaussures",
        price: 150,
        category: "vetements",
        image: "👟"
    },

    {
        id: 6,
        name: "Montre",
        price: 200,
        category: "accessoires",
        image: "⌚"
    },

    {
        id: 7,
        name: "Sac",
        price: 90,
        category: "accessoires",
        image: "👜"
    },

    {
        id: 8,
        name: "Lunettes",
        price: 60,
        category: "accessoires",
        image: "🕶️"
    }

];
let cart = JSON.parse(localStorage.getItem("shopEasyCart")) || [];
const productsContainer =
    document.getElementById("productsContainer");

function displayProducts(list) {

    productsContainer.innerHTML = "";

    if (list.length === 0) {
        productsContainer.innerHTML =
            "<p>Aucun produit trouvé.</p>";
        return;
    }

    list.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `

            <div class="product-image">
                ${product.image}
            </div>

            <h3>${product.name}</h3>

            <p>${product.category}</p>

            <p class="price">
                ${product.price.toFixed(2)} DT
            </p>

            <button
                class="add-btn"
                onclick="addToCart(${product.id})">

                Ajouter au panier

            </button>

        `;

        productsContainer.appendChild(card);

    });

}

function addToCart(id) {

    const product = products.find(p => p.id === id);

    const existingProduct = cart.find(p => p.id === id);

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    saveCart();

    displayCart();

}
function displayCart() {

    const cartContainer =
        document.getElementById("cartContainer");

    const totalPrice =
        document.getElementById("totalPrice");

    cartContainer.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartContainer.innerHTML =
            '<p class="empty-cart">Votre panier est vide.</p>';

    }

    cart.forEach(product => {

        total += product.price * product.quantity;

        const item = document.createElement("div");

        item.className = "cart-item";

        item.innerHTML = `

            <div class="cart-info">

                <h3>
                    ${product.image} ${product.name}
                </h3>

                <p>
                    ${product.price} DT
                </p>

            </div>

            <div class="quantity-controls">

                <button onclick="changeQuantity(${product.id}, -1)">
                    -
                </button>

                <span>${product.quantity}</span>

                <button onclick="changeQuantity(${product.id}, 1)">
                    +
                </button>

                <button
                    class="remove-btn"
                    onclick="removeFromCart(${product.id})">

                    ✕

                </button>

            </div>

        `;

        cartContainer.appendChild(item);

    });

    totalPrice.textContent = total.toFixed(2) + " DT";

}
function changeQuantity(id, change) {

    const product = cart.find(p => p.id === id);

    if (!product) return;

    product.quantity += change;

    if (product.quantity <= 0) {

        removeFromCart(id);

        return;

    }

    saveCart();

    displayCart();

}
function removeFromCart(id) {

    cart = cart.filter(product => product.id !== id);

    saveCart();

    displayCart();

}


// 8. CLEAR CART

document.getElementById("clearCart")
    .addEventListener("click", function() {

        cart = [];

        saveCart();

        displayCart();

    });

document.getElementById("searchInput")
    .addEventListener("input", filterProducts);


// 10. FILTER BY CATEGORY

document.getElementById("categoryFilter")
    .addEventListener("change", filterProducts);


function filterProducts() {

    const searchValue =
        document.getElementById("searchInput")
        .value.toLowerCase();

    const categoryValue =
        document.getElementById("categoryFilter").value;

    const filteredProducts = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(searchValue);

        const matchesCategory =
            categoryValue === "all" ||
            product.category === categoryValue;

        return matchesSearch && matchesCategory;

    });

    displayProducts(filteredProducts);

}
function saveCart() {

    localStorage.setItem(
        "shopEasyCart",
        JSON.stringify(cart)
    );

}

displayProducts(products);

displayCart();