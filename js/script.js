let cartCount = 0;

const addButtons = document.querySelectorAll(".addBtn");
const cartDisplay = document.getElementById("cartCount");

addButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        cartCount++;
        cartDisplay.innerText = "Items in Cart: " + cartCount;
        alert("Item added to cart!");
    });
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
    if(cartCount === 0){
        alert("Your cart is empty!");
    } else {
        alert("Checkout system coming soon!");
    }
});

document.getElementById("shopBtn").addEventListener("click", () => {
    document.getElementById("products").scrollIntoView({behavior: "smooth"});
});

