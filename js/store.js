/* ============================================================
   Clover Lane — cart, account & shared chrome (localStorage-backed)
   ============================================================ */

const LS_CART = "cloverlane_cart";
const LS_USERS = "cloverlane_users";
const LS_SESSION = "cloverlane_session";

/* ---------------- cart helpers ---------------- */
function getCart() {
  try { return JSON.parse(localStorage.getItem(LS_CART)) || []; }
  catch (e) { return []; }
}
function saveCart(cart) {
  localStorage.setItem(LS_CART, JSON.stringify(cart));
  updateCartBadge();
}
function addToCart(id, size, qty) {
  const cart = getCart();
  const existing = cart.find(i => i.id === id && i.size === size);
  if (existing) existing.qty += qty;
  else cart.push({ id, size, qty });
  saveCart(cart);
}
function removeFromCart(id, size) {
  saveCart(getCart().filter(i => !(i.id === id && i.size === size)));
}
function setQty(id, size, qty) {
  const cart = getCart();
  const item = cart.find(i => i.id === id && i.size === size);
  if (item) { item.qty = Math.max(1, qty); saveCart(cart); }
}
function cartCount() {
  return getCart().reduce((n, i) => n + i.qty, 0);
}
function cartTotal() {
  return getCart().reduce((sum, i) => {
    const p = getProduct(i.id);
    return sum + (p ? p.price * i.qty : 0);
  }, 0);
}
function updateCartBadge() {
  document.querySelectorAll(".cart-badge").forEach(b => {
    const n = cartCount();
    b.textContent = n;
    b.style.display = n > 0 ? "flex" : "none";
  });
}

/* ---------------- auth helpers ---------------- */
function getUsers() {
  try { return JSON.parse(localStorage.getItem(LS_USERS)) || []; }
  catch (e) { return []; }
}
function saveUsers(users) { localStorage.setItem(LS_USERS, JSON.stringify(users)); }

function signUp({ name, email, password }) {
  const users = getUsers();
  if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
    return { ok: false, error: "An account with this email already exists." };
  }
  const user = { name, email, password, joined: new Date().toISOString(), addresses: [], orders: [] };
  users.push(user);
  saveUsers(users);
  localStorage.setItem(LS_SESSION, email);
  return { ok: true };
}
function logIn(email, password) {
  const user = getUsers().find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (!user) return { ok: false, error: "We couldn't find an account with that email and password." };
  localStorage.setItem(LS_SESSION, email);
  return { ok: true };
}
function logOut() {
  localStorage.removeItem(LS_SESSION);
}
function currentUser() {
  const email = localStorage.getItem(LS_SESSION);
  if (!email) return null;
  return getUsers().find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
}
function updateCurrentUser(fields) {
  const email = localStorage.getItem(LS_SESSION);
  const users = getUsers();
  const idx = users.findIndex(u => u.email.toLowerCase() === email.toLowerCase());
  if (idx === -1) return;
  users[idx] = { ...users[idx], ...fields };
  saveUsers(users);
}

/* ---------------- toast ---------------- */
function showToast(msg) {
  let toast = document.querySelector(".cl-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "cl-toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* ---------------- shared chrome: header + petals + footer ---------------- */
function renderHeader(active) {
  const user = currentUser();
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="header-inner">
      <a href="index.html" class="logo">🌿 Clover Lane</a>
      <nav class="main-nav">
        <a href="index.html" class="${active==='home'?'active':''}">Home</a>
        <a href="shop.html" class="${active==='shop'?'active':''}">Shop</a>
        <a href="${user ? 'account.html' : 'login.html'}" class="${active==='account'?'active':''}">${user ? 'My Account' : 'Log In'}</a>
      </nav>
      <div class="header-actions">
        <div class="search-wrap">
          <input type="search" id="quickSearch" placeholder="Search dresses, tops…" aria-label="Search products"/>
          <span class="search-icon">🔍</span>
          <div id="searchResults" class="search-results"></div>
        </div>
        <a href="cart.html" class="cart-link" aria-label="View cart">
          🧺 <span class="cart-badge">0</span>
        </a>
      </div>
    </div>`;
  document.body.prepend(header);
  updateCartBadge();
  setupQuickSearch();
}

function setupQuickSearch() {
  const input = document.getElementById("quickSearch");
  const results = document.getElementById("searchResults");
  if (!input) return;
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { results.classList.remove("show"); results.innerHTML = ""; return; }
    const matches = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    ).slice(0, 6);
    results.innerHTML = matches.length
      ? matches.map(p => `
        <a href="product.html?id=${p.id}" class="search-result-item">
          <span class="mini-thumb">${productMedia(p, false)}</span>
          <span>${p.name}<small>${p.category} · $${p.price}</small></span>
        </a>`).join("")
      : `<div class="no-results">No products found for "${q}"</div>`;
    results.classList.add("show");
  });
  input.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      window.location.href = `shop.html?search=${encodeURIComponent(input.value.trim())}`;
    }
  });
  document.addEventListener("click", e => {
    if (!e.target.closest(".search-wrap")) results.classList.remove("show");
  });
}

function renderPetals(count) {
  const wrap = document.createElement("div");
  wrap.className = "petal-field";
  wrap.setAttribute("aria-hidden", "true");
  const emojis = ["🌸","🍃","🌼","🌿"];
  for (let i = 0; i < (count || 12); i++) {
    const span = document.createElement("span");
    span.className = "petal";
    span.textContent = emojis[i % emojis.length];
    span.style.left = Math.random() * 100 + "vw";
    span.style.animationDuration = (10 + Math.random() * 12) + "s";
    span.style.animationDelay = (Math.random() * 10) + "s";
    span.style.fontSize = (12 + Math.random() * 14) + "px";
    wrap.appendChild(span);
  }
  document.body.prepend(wrap);
}

function renderFooter() {
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="footer-inner">
      <div class="footer-brand">
        <p class="logo">🌿 Clover Lane</p>
        <p>Soft clothes for softer days. Made with tea breaks and good playlists.</p>
      </div>
      <div class="footer-col">
        <h4>Shop</h4>
        <a href="shop.html">All Products</a>
        <a href="shop.html?category=Dresses">Dresses</a>
        <a href="shop.html?category=Outerwear">Outerwear</a>
      </div>
      <div class="footer-col">
        <h4>Account</h4>
        <a href="signup.html">Create Account</a>
        <a href="login.html">Log In</a>
        <a href="cart.html">View Cart</a>
      </div>
      <div class="footer-col">
        <h4>Say hi</h4>
        <p>hello@cloverlane.example</p>
        <p class="footer-socials">🌷 🌻 🐝</p>
      </div>
    </div>
    <p class="footer-bottom">© 2026 Clover Lane. All rights blooming.</p>`;
  document.body.appendChild(footer);
}

document.addEventListener("DOMContentLoaded", updateCartBadge);
