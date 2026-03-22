let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart(){
let container = document.getElementById("cart-items");
container.innerHTML="";

let total = 0;

cart.forEach((item,index)=>{
total += item.price * item.qty;

container.innerHTML += `
<div class="cart-item">
    <img src="${item.image}" class="cart-img">

    <div class="cart-info">
        <h4>${item.name}</h4>
        <p>$${item.price}</p>
        <div class="qty">
            <button onclick="changeQty(${index},-1)">-</button>
            <span>${item.qty}</span>
            <button onclick="changeQty(${index},1)">+</button>
        </div>
    </div>

    <button class="remove" onclick="removeItem(${index})">✖</button>
</div>
`;
});

document.getElementById("total").innerText = "Total: $" + total;
}

function changeQty(i,val){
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
// გვერდის ჩატვირთვისას გაასუფთავე კალათა
localStorage.removeItem("cart");

renderCart();
/* 🌸 Sakura Animation */
const sakuraContainer = document.createElement("div");
sakuraContainer.classList.add("sakura-container");
document.body.appendChild(sakuraContainer);

function createPetal(){
    const petal = document.createElement("div");
    petal.classList.add("sakura");

    petal.style.left = Math.random() * window.innerWidth + "px";
    petal.style.animationDuration = (4 + Math.random() * 4) + "s";
    petal.style.opacity = Math.random();

    sakuraContainer.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 8000);
}

setInterval(createPetal, 300);