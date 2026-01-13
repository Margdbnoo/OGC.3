console.log("SCRIPT OK");
function filter(type) {
  document.querySelectorAll('.card').forEach(card => {
    card.style.display =
      type === 'all' || card.classList.contains(type)
        ? 'block'
        : 'none';
  });
}

function openProduct(name, price) {
  pName.innerText = name;
  pPrice.innerText = price;
  productModal.style.display = 'flex';
}
function closeProduct() {
  productModal.style.display = 'none';
}
function openLogin() {
  document.getElementById("loginPopup").style.display = "flex";
}

function openSell() {
  if (!loggedIn) {
    openLogin();
  } else {
    document.getElementById("sellPopup").style.display = "flex";
  }
}
function closeLogin() {
  loginModal.style.display = 'none';
}

function openSell() {
  sellModal.style.display = 'flex';
}
function closeSell() {
  sellModal.style.display = 'none';
}
function previewImage(event) {
  const img = document.getElementById('preview');
  img.src = URL.createObjectURL(event.target.files[0]);
  img.style.display = 'block';
}
function googleLogin() {
  alert("Google login (demo)");
}

function facebookLogin() {
  alert("Facebook login (demo)");
}

let loggedIn = false;

const productBox = document.getElementById("products");

/* RENDER PRODUCTS */
function renderProducts(list) {
  productBox.innerHTML = "";
  list.forEach(p => {
    productBox.innerHTML += `
      <div class="card" onclick="openProduct(${p.id})">
        <img src="${p.image}">
        <h3>${p.name}</h3>
        <p>${p.price}</p>
      </div>
    `;
  });
}

renderProducts(products);

/* SEARCH */
function searchProduct() {
  const val = document.getElementById("search").value.toLowerCase();
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(val)
  );
  renderProducts(filtered);
}

/* LOGIN CHECK */
function googleLogin() {
  loggedIn = true;
  alert("Амжилттай нэвтэрлээ");
  closeLogin();
}

function openSell() {
  if (!loggedIn) {
    openLogin();
  } else {
    sellModal.style.display = "flex";
  }
}

/* PRODUCT PAGE */
function openProduct(id) {
  window.location.href = `product.html?id=${id}`;
}
function openChat() {
  document.getElementById("chatPopup").style.display = "flex";
}

function closeChat() {
  document.getElementById("chatPopup").style.display = "none";
}

function sendChat() {
  const input = document.getElementById("chatInput");
  const msg = input.value.trim();
  if (!msg) return;

  const box = document.getElementById("chatMessages");
  box.innerHTML += `<div class="msg user">${msg}</div>`;
  input.value = "";

  box.scrollTop = box.scrollHeight;
}
function searchByImage(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function () {
    const imgData = reader.result;

    // demo logic: ижил төрлийн зурагтай бараа гаргах
    const result = products.filter(p =>
      p.image.includes("phone") || p.image.includes("iphone")
    );

    renderProducts(result);
  };
  reader.readAsDataURL(file);
}
