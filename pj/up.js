const baseUrl = 'https://restaurant.stepprojects.ge';
let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* =========================
   LOAD CATEGORIES
========================= */
function loadCategories(){
fetch(baseUrl + "/api/Categories/GetAll")
.then(res => res.json())
.then(data => {
    let nav = document.getElementById("categories");

    nav.innerHTML = `
    <button class="active" onclick="setActive(this); loadProducts()">All</button>
    `;

    data.forEach(c => {
        nav.innerHTML += `
        <button onclick="setActive(this); loadProducts(${c.id})">
            ${c.name}
        </button>
        `;
    });
});
}

/* =========================
   LOAD PRODUCTS
========================= */
function loadProducts(catId){
fetch(baseUrl + "/api/Products/GetAll")
.then(res => res.json())
.then(data => {
    let products = document.getElementById("products");
    products.innerHTML = "";

    data
    .filter(p => !catId || p.categoryId == catId)
    .forEach(p => {

        let imageUrl = p.image;

        if (imageUrl && !imageUrl.startsWith('http')) {
            imageUrl = baseUrl + imageUrl;
        } else if (!imageUrl) {
            imageUrl = 'https://via.placeholder.com/150';
        }

        products.innerHTML += `
        <div class="product-card" onclick="openModal('${p.name}','${p.description}','${imageUrl}')">
            <img src="${imageUrl}">
            <h3>${p.name}</h3>
            <p>$${p.price}</p>
            <button onclick="event.stopPropagation(); addToCart('${p.name}',${p.price},'${imageUrl}')">
                Add
            </button>
        </div>
        `;
    });

    setupSearch(); // 🔍 search აქ გადმოვიტანეთ
});
}

/* =========================
   CART
========================= */
function addToCart(name, price, image){
let item = cart.find(i => i.name === name);

if(item){
    item.qty++;
} else {
    cart.push({name, price, image, qty:1});
}

localStorage.setItem("cart", JSON.stringify(cart));
showToast("Added to cart 🛒");
}

function renderCart(){
let container = document.getElementById("cart-items");
if(!container) return; // ❗ cart.html-ზე მუშაობს მხოლოდ

container.innerHTML = "";
let total = 0;

cart.forEach((item,index) => {

    total += item.price * item.qty;

    container.innerHTML += `
    <div class="cart-item">
        <img src="${item.image}" class="cart-img">

        <div class="cart-info">
            <h4>${item.name}</h4>
            <p>$${item.price}</p>

            <div class="qty">
                <button onclick="changeQty(${index},1)">+</button>
                <span>${item.qty}</span>
                <button onclick="changeQty(${index},-1)">-</button>
            </div>
        </div>

        <button class="remove" onclick="removeItem(${index})">X</button>
    </div>
    `;
});

document.getElementById("total").innerText = "Total: $" + total;
}

function changeQty(i, val){
cart[i].qty += val;

if(cart[i].qty <= 0){
    cart.splice(i,1);
}

localStorage.setItem("cart", JSON.stringify(cart));
renderCart();
}

function removeItem(i){
cart.splice(i,1);
localStorage.setItem("cart", JSON.stringify(cart));
renderCart();
}

/* =========================
   UI
========================= */
function setActive(btn){
document.querySelectorAll(".categories-bar button")
.forEach(b => b.classList.remove("active"));

btn.classList.add("active");
}

/* =========================
   MODAL
========================= */
function openModal(name, desc, img){
document.getElementById("modal").classList.remove("hidden");
document.getElementById("modal-title").innerText = name;
document.getElementById("modal-desc").innerText = desc;
document.getElementById("modal-img").src = img;
}

function closeModal(){
document.getElementById("modal").classList.add("hidden");
}

/* =========================
   TOAST
========================= */
function showToast(text){
let t = document.createElement("div");
t.className = "toast";
t.innerText = text;

document.body.appendChild(t);

setTimeout(() => t.classList.add("show"), 100);
setTimeout(() => t.remove(), 2000);
}

/* =========================
   SAKURA 🌸
========================= */
const sakuraContainer = document.querySelector(".sakura-container");

if(sakuraContainer){
function createPetal(){
    const petal = document.createElement("div");
    petal.classList.add("sakura");

    petal.style.left = Math.random() * window.innerWidth + "px";
    petal.style.animationDuration = (4 + Math.random() * 4) + "s";
    petal.style.opacity = Math.random();

    sakuraContainer.appendChild(petal);

    setTimeout(() => petal.remove(), 8000);
}
setInterval(createPetal, 300);
}

/* =========================
   SEARCH
========================= */
function setupSearch(){
const searchInput = document.getElementById("search");

if(!searchInput) return;

searchInput.addEventListener("input", function(){
    const value = this.value.toLowerCase();
    const products = document.querySelectorAll(".product-card");

    products.forEach(product => {
        const title = product.querySelector("h3").innerText.toLowerCase();

        product.style.display = title.includes(value) ? "block" : "none";
    });
});
}

/* =========================
   USER (LOGIN)
========================= */
function checkUser(){
let user = localStorage.getItem("currentUser");

let authBox = document.getElementById("authBox");
let userBox = document.getElementById("userBox");

if(user){
    if(authBox) authBox.style.display = "none";

    if(userBox){
        userBox.innerHTML = `
        <span>${user}</span>
        <button onclick="logout()">Logout</button>
        `;
    }
}
}

function logout(){
localStorage.removeItem("currentUser");
location.reload();
}

/* =========================
   INIT
========================= */
checkUser();
loadCategories();
loadProducts();
renderCart();