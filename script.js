// ===============================
// ADD ITEM TO CART
// ===============================
function addToCart(foodName, price) {

    // Get the current cart
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Add the selected food
    cart.push({
        name: foodName,
        price: price
    });

    // Save the updated cart
    localStorage.setItem("cart", JSON.stringify(cart));

    // Notify the user
    alert(foodName + " has been added to your cart!");
}


// ===============================
// DISPLAY CART
// ===============================
function displayCart() {

    // Get the saved cart
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Find the cart container
    let cartContainer = document.getElementById("cart-items");

    // Find the total price element
    let totalPrice = document.getElementById("total-price");

    // If we're not on cart.html, stop here
    if (!cartContainer) {
        return;
    }

    // Clear old cart items
    cartContainer.innerHTML = "";

    // Start total at zero
    let total = 0;

    // Display each item
    cart.forEach(function(item, index) {

        cartContainer.innerHTML += `
            <div class="food-card">

                <h2>${item.name}</h2>

                <h3>KSh ${item.price}</h3>

                <button onclick="removeItem(${index})">
                    Remove
                </button>

            </div>
        `;

        // Add item price to total
        total += item.price;

    });

    // Display total price
    if (totalPrice) {
        totalPrice.textContent = "Total: KSh " + total;
    }

}


// ===============================
// REMOVE ITEM
// ===============================
function removeItem(index) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Remove one item
    cart.splice(index, 1);

    // Save updated cart
    localStorage.setItem("cart", JSON.stringify(cart));

    // Refresh cart
    displayCart();

}