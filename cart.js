// Get Cart Data
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// HTML Elements
const cartItems = document.getElementById("cartItems");
const totalItems = document.getElementById("totalItems");
const subTotal = document.getElementById("subTotal");
const totalPrice = document.getElementById("totalPrice");

// Display Cart
function displayCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = `
        <div style="text-align: center; padding: 80px;">
            <h2>Your Cart is Empty :(</h2>
            <p>Add products to continue shopping.</p>
        </div>
        `;
        totalItems.innerHTML = "0";
        subTotal.innerHTML = "₹0";
        totalPrice.innerHTML = "₹0";
        return;
    }

    // Group Products
    let groupedCart = [];
    cart.forEach(product => {
        const exist = groupedCart.find(item => item.id === product.id);
        if (exist) {
            exist.quantity++;
        } else {
            groupedCart.push({
                ...product,
                quantity: 1
            });
        }
    });

    let total = 0;
    let totalQty = 0;

    groupedCart.forEach(product => {
        total += product.price * product.quantity;
        totalQty += product.quantity;
        cartItems.innerHTML += `
        <div style="
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 1px solid #ddd;
            padding: 15px 0;
            margin-bottom: 15px;
            box-shadow:0 5px 15px rgba(0,0,0,1);
        ">
        <div style="
    display: flex;
    align-items: center;
    gap: 20px;
">
    <img 
        src="${product.image}" 
        style="
            width: 120px;
            height: 120px;
            object-fit: contain;
        ">
    <div>
        <h2>${product.name}</h2>
        <h3 style="color: green;">₹${product.price}</h3>
        <div style="
            display: flex;
            align-items: center;
            gap: 10px;
        ">
            <button onclick="decreaseQuantity(${product.id})" 
                style="
                    width: 35px;
                    height: 35px;
                    border: none;
                    border-radius: 50%;
                    background: #dc3545;
                    color: white;
                    cursor: pointer;
                "
            >
                -
            </button>

            <span style="
                font-size: 22px;
            ">
                ${product.quantity}
            </span>

            <button onclick="increaseQuantity(${product.id})" 
                style="
                    width: 35px;
                    height: 35px;
                    border: none;
                    border-radius: 50%;
                    background: #28a745;
                    color: white;
                    cursor: pointer;
                ">
                +
            </button>
        </div>
    </div>
</div>

        
    `;
    });
totalItems.innerHTML = totalQty;
    subTotal.innerHTML = "₹" + total;
    totalPrice.innerHTML = "₹" + total;
}

// Increase Quantity
function increaseQuantity(id) {
    const product = cart.find(item => item.id === id);
    if (product) {
        cart.push(product);
        localStorage.setItem("cart", JSON.stringify(cart));
        displayCart();
    }
}

// Decrease Quantity
function decreaseQuantity(id) {
    const index = cart.findIndex(item => item.id === id);

    if (index !== -1) {
        cart.splice(index, 1);
    }
        localStorage.setItem("cart", JSON.stringify(cart));
        displayCart();
    }

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

// Continue Shopping
function goBack() {
    window.location.href = "products.html";
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    alert("Order Placed Successfully!");
    localStorage.removeItem("cart");
    window.location.href = "products.html";
}

displayCart();