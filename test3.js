
const products = [
    {
        name: "Smart Watch",
        price: 45,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        name: "Headphones",
        price: 35,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        name: "Running Shoes",
        price: 65,
        category: "Shoes",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        name: "Backpack",
        price: 40,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    },
    {
        name: "Camera",
        price: 180,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
    },
    {
        name: "Fashion Shirt",
        price: 25,
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },
    {
        name: "Sunglasses",
        price: 20,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },
    {
        name: "Sneakers",
        price: 75,
        category: "Shoes",
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500"
    }
];

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const cartCount = document.getElementById("cartCount");

let cart = 0;
let currentCategory = "All";

// Display Products
function displayProducts(items) {

    productGrid.innerHTML = "";

    if (items.length === 0) {
        productGrid.innerHTML =
            '<p class="empty-message">No products found.</p>';
        return;
    }

    items.forEach(product => {

        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <div class="product-info">
                <h3>${product.name}</h3>

                <p class="price">$${product.price.toFixed(2)}</p>

                <button class="add-btn">
                    Add to Cart
                </button>
            </div>
        `;

        card.querySelector(".add-btn").addEventListener("click", () => {
            cart++;
            cartCount.textContent = cart;
        });

        productGrid.appendChild(card);
    });
}

// Search Products
function filterProducts() {

    const searchText = searchInput.value.toLowerCase();

    const filtered = products.filter(product => {

        const matchName = product.name.toLowerCase()
            .includes(searchText);

        const matchCategory =
            currentCategory === "All" ||
            product.category === currentCategory;

        return matchName && matchCategory;
    });

    displayProducts(filtered);
}

searchInput.addEventListener("input", filterProducts);

// Category Filter
document.querySelectorAll(".category").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelector(".category.active")
            ?.classList.remove("active");

        button.classList.add("active");

        currentCategory = button.dataset.category;

        filterProducts();
    });
});

// Initial Products
displayProducts(products);
