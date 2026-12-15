// js/script.js: main interactions (external JavaScript)

/* Photos, prices and home covers. Change any price number here (in rupees). */
const DATA = {
  "covers": { "dresses": "images/dresses-cover.jpg", "saris": "images/saris-cover.jpg" },
  "sections": {
    "kurta-sets": [
      {"src":"images/kurta-sets-01.jpg","price":3200},{"src":"images/kurta-sets-02.jpg","price":4800},
      {"src":"images/kurta-sets-03.jpg","price":3900},{"src":"images/kurta-sets-04.jpg","price":4500},
      {"src":"images/kurta-sets-05.jpg","price":2900},{"src":"images/kurta-sets-06.jpg","price":5200},
      {"src":"images/kurta-sets-07.jpg","price":3600},{"src":"images/kurta-sets-08.jpg","price":4100}
    ],
    "lehengas": [
      {"src":"images/lehengas-01.jpg","price":9500},{"src":"images/lehengas-02.jpg","price":7800},
      {"src":"images/lehengas-03.jpg","price":11500},{"src":"images/lehengas-04.jpg","price":8600},
      {"src":"images/lehengas-05.jpg","price":6900},{"src":"images/lehengas-06.jpg","price":7400},
      {"src":"images/lehengas-07.jpg","price":10200}
    ],
    "half-sarees": [
      {"src":"images/half-sarees-01.jpg","price":4200},{"src":"images/half-sarees-02.jpg","price":3500},
      {"src":"images/half-sarees-03.jpg","price":5100},{"src":"images/half-sarees-04.jpg","price":3800},
      {"src":"images/half-sarees-05.jpg","price":4600}
    ],
    "kanchivaram": [
      {"src":"images/kanchivaram-01.jpg","price":6500},{"src":"images/kanchivaram-02.jpg","price":7200},
      {"src":"images/kanchivaram-03.jpg","price":8400},{"src":"images/kanchivaram-04.jpg","price":5800},
      {"src":"images/kanchivaram-05.jpg","price":6100},{"src":"images/kanchivaram-06.jpg","price":9000},
      {"src":"images/kanchivaram-07.jpg","price":7600},{"src":"images/kanchivaram-08.jpg","price":6800},
      {"src":"images/kanchivaram-09.jpg","price":8100}
    ],
    "cotton": [
      {"src":"images/cotton-01.jpg","price":1500},{"src":"images/cotton-02.jpg","price":1800},
      {"src":"images/cotton-03.jpg","price":1200},{"src":"images/cotton-04.jpg","price":2200},
      {"src":"images/cotton-05.jpg","price":1600},{"src":"images/cotton-06.jpg","price":2400},
      {"src":"images/cotton-07.jpg","price":1900},{"src":"images/cotton-08.jpg","price":1400}
    ]
  }
};

const CATALOG = {
  dresses: { title: "Dresses", caption: "The Grace Wardrobe", cover: DATA.covers.dresses,
    children: [ {id:"kurta-sets", title:"Kurta Sets"}, {id:"lehengas", title:"Lehengas"}, {id:"half-sarees", title:"Half Sarees"} ] },
  saris: { title: "Saris", caption: "Drapes & Dreams", cover: DATA.covers.saris,
    children: [ {id:"kanchivaram", title:"Kanchivaram"}, {id:"cotton", title:"Cotton"} ] }
};

const EMAIL = "n230407@gmail.in";
let CART = [];

const rupees = n => "₹" + Number(n).toLocaleString("en-IN");
const photoOrPlaceholder = (src, label) => src ? `<img src="${src}" alt="${label}">` : `<span class="placeholder">${label} photo</span>`;

document.addEventListener("DOMContentLoaded", function () {
  const app = document.getElementById("app");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const musicButton = document.getElementById("musicButton");
  const music = document.getElementById("backgroundMusic");
  const homeMedia = document.getElementById("home-media");

  /* ---------- Helpers ---------- */

  // Show a message inside the page (no pop-up)
  function showNotice(text) {
    const notice = document.getElementById("notice");
    if (notice) notice.textContent = text;
  }

  // prompt() input: returns trimmed text, or "" if cancelled or empty
  function askForInput(question) {
    const answer = prompt(question);
    return answer === null ? "" : answer.trim();
  }

  function updateCartLink() {
    const total = CART.reduce((s, i) => s + i.price, 0);
    document.getElementById("cart-link").textContent = `Cart (${CART.length}) · ${rupees(total)}`;
  }

  /* ---------- Rendering ---------- */

  function renderHome() {
    const door = (key, c) => `<a class="door" href="#${key}">
        <div class="arch">${photoOrPlaceholder(c.cover, c.title)}</div>
        <h2>${c.title}</h2><div class="caption">${c.caption}</div></a>`;
    app.innerHTML = `
      <section class="hero">
        <h1>Roots &amp; Roses</h1>
        <p class="tagline">Tradition in every thread</p>
        <p>A collection of beauty, a celebration of grace, and the cultural richness of Indian womanhood.</p>
        <button type="button" class="btn" data-action="offer">Claim Welcome Offer</button>
      </section>
      <section class="doors">${door("dresses", CATALOG.dresses)}${door("saris", CATALOG.saris)}</section>`;
  }

  function renderCategory(key) {
    const c = CATALOG[key];
    const cards = c.children.map(s => {
      const first = (DATA.sections[s.id] || [])[0];
      return `<a class="card" href="#${key}/${s.id}">
        <div class="tile">${photoOrPlaceholder(first && first.src, s.title)}</div>
        <h3>${s.title}</h3></a>`;
    }).join("");
    app.innerHTML = `
      <div class="crumb"><a href="#">Home</a></div>
      <h2 class="page">${c.title}</h2>
      <p class="page-caption">${c.caption}</p>
      <div class="grid">${cards}</div>`;
  }

  function renderGallery(key, sub) {
    const c = CATALOG[key];
    const s = c.children.find(x => x.id === sub);
    const photos = DATA.sections[s.id] || [];
    const tiles = photos.length ? photos.map((p, i) => `
        <div class="item">
          <div class="tile" data-action="zoom" data-src="${p.src}"><img src="${p.src}" alt="${s.title} ${i + 1}"></div>
          <div class="price">${rupees(p.price)}</div>
          <button type="button" class="add" data-action="add" data-src="${p.src}" data-price="${p.price}" data-section="${s.title}">Add to cart</button>
        </div>`).join("")
      : `<div class="note">No photos added yet for ${s.title}.</div>`;
    app.innerHTML = `
      <div class="crumb"><a href="#">Home</a> / <a href="#${key}">${c.title}</a></div>
      <h2 class="page">${s.title}</h2>
      <div class="grid">${tiles}</div>`;
  }

  function contactBlock() {
    return `<section class="contact"><h3>Contact us</h3>
      Email: <a href="mailto:${EMAIL}">${EMAIL}</a><br>
      Phone: <a href="tel:+918193427694">+91 81934 27694</a></section>`;
  }

  function renderCart() {
    if (!CART.length) {
      app.innerHTML = `<div class="crumb"><a href="#">Home</a> / Cart</div>
        <h2 class="page">Your cart</h2>
        <div class="note">Your cart is empty. Browse the collection and tap "Add to cart".</div>${contactBlock()}`;
      return;
    }
    const rows = CART.map((it, i) => `<div class="cart-row">
        <img src="${it.src}" alt="${it.section}">
        <div class="info"><div>${it.section}</div><div class="price">${rupees(it.price)}</div>
        <button type="button" class="remove" data-action="remove" data-index="${i}">Remove</button></div></div>`).join("");
    const total = CART.reduce((s, i) => s + i.price, 0);
    app.innerHTML = `<div class="crumb"><a href="#">Home</a> / Cart</div>
      <h2 class="page">Your cart</h2>${rows}
      <div class="total">Total: ${rupees(total)}</div>
      <div class="btn-row">
        <button type="button" class="btn" data-action="order">Place order by email</button>
        <button type="button" class="btn btn-outline" data-action="clear">Clear cart</button>
      </div>
      <p id="notice" class="notice" aria-live="polite"></p>
      ${contactBlock()}`;
  }

  function route() {
    const [key, sub] = decodeURIComponent(location.hash.replace("#", "")).split("/");
    const onHome = !CATALOG[key] && key !== "cart";
    homeMedia.hidden = !onHome;
    if (key === "cart") return renderCart();
    const c = CATALOG[key];
    if (!c) return renderHome();
    if (!sub || !c.children.find(x => x.id === sub)) return renderCategory(key);
    renderGallery(key, sub);
  }

  /* ---------- Cart actions ---------- */

  function addToCart(btn) {
    CART.push({ src: btn.dataset.src, price: Number(btn.dataset.price), section: btn.dataset.section });
    updateCartLink();
    btn.textContent = "Added ✓";
    setTimeout(() => { btn.textContent = "Add to cart"; }, 1200);
  }

  function clearCart() {
    if (!CART.length) return;
    const sure = confirm("Clear all items from your cart?");
    if (!sure) return;
    CART = [];
    updateCartLink();
    renderCart();
  }

  function placeOrder() {
    if (!CART.length) { showNotice("Your cart is empty."); return; }

    const proceed = confirm("Send your order by email?");
    if (!proceed) { showNotice("Order not sent. Your cart is still saved."); return; }

    const name = askForInput("Enter your name for the order:");
    if (name === "") { showNotice("Name cannot be empty. Please try again."); return; }

    const total = CART.reduce((s, i) => s + i.price, 0);
    const lines = CART.map((it, i) => `${i + 1}. ${it.section} - ${rupees(it.price)}`).join("\n");
    const body = `Hello, my name is ${name}. I would like to order:\n${lines}\n\nTotal: ${rupees(total)}`;
    const mail = `mailto:${EMAIL}?subject=${encodeURIComponent("Order from Roots & Roses")}&body=${encodeURIComponent(body)}`;

    alert(`Thank you, ${name}! Your order email is ready to send.`);
    window.location.href = mail;
    showNotice(`Thanks ${name}, your order email is ready.`);
  }

  /* ---------- Event listeners ---------- */

  // One listener on #app handles every button and gallery tile
  app.addEventListener("click", function (e) {
    const el = e.target.closest("[data-action]");
    if (!el) return;
    switch (el.dataset.action) {
      case "zoom":   openLightbox(el.dataset.src); break;
      case "add":    addToCart(el); break;
      case "remove":
        CART.splice(Number(el.dataset.index), 1);
        updateCartLink();
        renderCart();
        break;
      case "clear":  clearCart(); break;
      case "order":  placeOrder(); break;
      case "offer":
        alert("Welcome! Mention code WELCOME10 for 10% off your first order.");
        break;
    }
  });

  // Lightbox
  function openLightbox(src) {
    lightboxImg.src = src;
    lightbox.classList.add("open");
  }
  function closeLightbox() { lightbox.classList.remove("open"); }

  lightbox.addEventListener("click", closeLightbox);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
  });

  // Music On / Off: user-controlled, no autoplay
  musicButton.addEventListener("click", function () {
    if (music.paused) {
      music.play().catch(function () {
        showNotice("Your browser blocked the music. Please try again.");
      });
      musicButton.textContent = "Turn Music Off";
    } else {
      music.pause();
      musicButton.textContent = "Turn Music On";
    }
  });

  window.addEventListener("hashchange", route);
  updateCartLink();
  route();
});