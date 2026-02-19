let count = 1;
let price = 36;

const modal = document.getElementById("modal");
const modalImg = document.querySelector(".modal-main-img");
const modalTitle = modal.querySelector("h2");
const modalPrice = modal.querySelector(".price");
const thumbs = modal.querySelector(".thumbs");

document.querySelectorAll(".quick-btn").forEach(btn => {
    btn.onclick = () => {
        const card = btn.closest(".card");
        modalTitle.textContent = card.dataset.title;
        price = card.dataset.price;
        modalPrice.textContent = "£" + price;
        modalImg.src = card.dataset.img;

        thumbs.innerHTML = "";
        card.dataset.gallery.split(",").forEach(img => {
            const t = document.createElement("img");
            t.src = img;
            t.onclick = () => modalImg.src = img;
            thumbs.appendChild(t);
        });

        modal.style.display = "block";
    };
});

function closeModal() {
    modal.style.display = "none";
}

function increase() {
    count++;
    document.getElementById("count").innerText = count;
}

function decrease() {
    if (count > 1) count--;
    document.getElementById("count").innerText = count;
}

let cart = [];
let total = 0;

function addToCart() {
    const title = document.querySelector(".modal-info h2").innerText;
    const price = 36;
    const img = document.querySelector(".modal-box img").src;
    const qty = count;

    cart.push({ title, price, img, qty });
    renderCart();
    openCart();
}

function renderCart() {
    const cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = "";
    total = 0;

    cart.forEach(item => {
        total += item.price * item.qty;

        cartItems.innerHTML += `
            <div class="cart-item">
                <img src="${item.img}">
                <div class="cart-info">
                    <h4>${item.title}</h4>
                    <p>Quantity: ${item.qty}</p>
                </div>
                <div class="cart-price">£${item.price * item.qty}</div>
            </div>
        `;
    });

    document.getElementById("cartTotal").innerText = "£" + total.toFixed(2);
    document.getElementById("cartCount").innerText = cart.length;
}

function openCart() {
    document.getElementById("cartPanel").classList.add("active");
    document.getElementById("cartOverlay").style.display = "block";
}

function closeCart() {
    document.getElementById("cartPanel").classList.remove("active");
    document.getElementById("cartOverlay").style.display = "none";
}


const openBtn = document.getElementById("openSignup");
const modall = document.getElementById("signupModall");
const closeBtn = document.getElementById("closeSignup");

openBtn.onclick = () => modall.classList.add("active");
closeBtn.onclick = () => modall.classList.remove("active");


const emailInput = document.getElementById("emailInput");
const signupBtn = document.getElementById("signupSubmit");

emailInput.addEventListener("input", () => {
  if (emailInput.value.trim() === "") {
    signupBtn.disabled = true;
  } else {
    signupBtn.disabled = false;
  }
});



const input = document.getElementById("searchInput");
const clearBtn = document.getElementById("clearBtn");
const dropdown = document.getElementById("searchDropdown");

function toggleClear(){
  clearBtn.style.display = input.value.length > 0 ? "block" : "none";
  dropdown.classList.add("active");
}

function clearSearch(){
  input.value = "";
  clearBtn.style.display = "none";
  input.focus();
  dropdown.classList.add("active");
}

function openSearch(){
  dropdown.classList.add("active");
}

document.addEventListener("click", e=>{
  if(!e.target.closest(".ds-search")){
    dropdown.classList.remove("active");
  }
});

document.addEventListener("keydown", e=>{
  if(e.key === "Escape"){
    dropdown.classList.remove("active");
  }
});


function toggleHeart(el){
  el.classList.toggle("active");

  const toast = document.getElementById("wishlistToast");

  if(el.classList.contains("active")){
    toast.innerText = "Added to Wishlist ❤️";
  }else{
    toast.innerText = "Removed from Wishlist 🤍";
  }

  toast.classList.add("show");

  setTimeout(()=>{
    toast.classList.remove("show");
  },2000);
}