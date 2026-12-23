/* ============================================================
   PRODUCT DETAIL PAGE — JavaScript (FINAL)
   Path: js/product.js
   ============================================================ */

/* ---------- 1. VARIABLES ---------- */
let currentProduct = null;
let currentQty = 1;
let cart = JSON.parse(localStorage.getItem("hod_cart_v2") || "[]");

/* ---------- 2. HELPER FUNCTIONS ---------- */
function formatRp(n) {
  if (n === null || n === undefined || isNaN(n)) return "Rp 0";
  return "Rp " + n.toLocaleString("id-ID");
}

function getProductById(id) {
  return products.find((p) => p.id.trim() === id.trim());
}

function getRelatedProducts(concern, currentId, limit = 4) {
  return products
    .filter(
      (p) =>
        p.concern.trim() === concern.trim() && p.id.trim() !== currentId.trim(),
    )
    .slice(0, limit);
}

function showToast(message) {
  const existingToast = document.querySelector(".toast-notification");
  if (existingToast) existingToast.remove();

  const toast = document.createElement("div");
  toast.className = "toast-notification";
  toast.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
      <line x1="3" y1="6" x2="21" y2="6"/>
      <path d="M16 10a4 4 0 0 1-8 0"/>
    </svg>
    <span>${message}</span>
  `;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("toast-hide");
    setTimeout(() => toast.remove(), 300);
  }, 2000);
}

/* ---------- 3. PHOTO DETECTION ---------- */
async function detectPhotos(productId, folder) {
  const photos = [];
  let i = 1;
  const cleanId = productId.trim();
  const cleanFolder = folder.trim();

  while (i <= 10) {
    const src = `../img/shop/${cleanFolder}/${cleanId}/${i}.jpg`;
    try {
      await new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = resolve;
        img.onerror = reject;
        img.src = src;
      });
      photos.push(src);
      i++;
    } catch {
      break;
    }
  }

  if (photos.length === 0) {
    photos.push(`../img/shop/${cleanFolder}/${cleanId}/1.jpg`);
  }
  return photos;
}

/* ---------- 4. PAGE RENDERING ---------- */
async function renderProductPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get("id");

  if (!productId) {
    window.location.href = "../index.html";
    return;
  }

  const product = getProductById(productId);
  if (!product) {
    document.getElementById("productTitle").textContent =
      "Produk Tidak Ditemukan";
    document.getElementById("productPrice").textContent = "—";
    return;
  }

  currentProduct = product;
  document.title = `${product.name.trim()} — House Of David Salon`;

  // Render Info Dasar
  document.getElementById("productTitle").textContent = product.name.trim();
  document.getElementById("productSize").textContent = product.size.trim();
  document.getElementById("productConcern").textContent = product.concern
    .trim()
    .toUpperCase();
  document.getElementById("productPrice").textContent = formatRp(product.price);
  document.getElementById("productDesc").textContent = product.desc.trim();

  // Render Benefits
  const benefitsEl = document.getElementById("productBenefits");
  if (benefitsEl && product.benefits) {
    benefitsEl.innerHTML = product.benefits
      .filter((item) => item.trim() !== "")
      .map((item) => {
        const parts = item.split(":");
        if (parts.length > 1) {
          return `<li><strong>${parts[0].trim()}:</strong> ${parts.slice(1).join(":").trim()}</li>`;
        }
        return `<li>${item.trim()}</li>`;
      })
      .join("");
  }

  // Render How To Use
  const howToUseEl = document.getElementById("productHowToUse");
  if (howToUseEl && product.howToUse) {
    howToUseEl.innerHTML = product.howToUse
      .filter((item) => item.trim() !== "")
      .map((item) => `<li>  ${item.trim()}</li>`)
      .join("");
  }

  // Render Foto
  const photos = await detectPhotos(product.id, product.folder);
  const galleryTrack = document.getElementById("productGalleryTrack");
  galleryTrack.innerHTML = "";
  photos.forEach((photo) => {
    const img = document.createElement("img");
    img.src = photo;
    img.alt = product.name.trim();
    img.loading = "lazy";
    galleryTrack.appendChild(img);
  });

  // Render Related Products
  renderRelatedProducts(product);
  updateCartBadge();
}

function renderRelatedProducts(product) {
  const related = getRelatedProducts(product.concern, product.id);
  const grid = document.getElementById("relatedGrid");

  if (related.length === 0) {
    document.getElementById("relatedProducts").style.display = "none";
    return;
  }

  grid.innerHTML = "";
  related.forEach((p) => {
    const card = document.createElement("div");
    card.className = "product-card";
    const imgPath = `../img/shop/${p.folder.trim()}/${p.id.trim()}/1.jpg`;

    card.innerHTML = `
      <a href="product.html?id=${p.id.trim()}" class="product-img-link">
        <div class="product-img">
          <img src="${imgPath}" alt="${p.name.trim()}" loading="lazy"
               onerror="this.style.display='none'; this.parentElement.style.background='linear-gradient(135deg, #e8d5b7 0%, #d4c4a8 100%)'"/>
        </div>
      </a>
      <div class="product-info">
        <h3 class="product-name">${p.name.trim()}</h3>
        <p class="product-size">${p.size.trim()}</p>
        <div class="product-foot">
          <strong class="product-price">${formatRp(p.price)}</strong>
          <button class="btn-add-cart" data-id="${p.id.trim()}" aria-label="Add to cart">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

/* ---------- 5. CART FUNCTIONALITY ---------- */
function saveCart() {
  localStorage.setItem("hod_cart_v2", JSON.stringify(cart));
}

function updateCartBadge() {
  const badge = document.getElementById("cartBadge");
  if (badge) {
    const totalQty = cart.reduce((s, i) => s + (i.qty || 1), 0);
    badge.textContent = totalQty;
    badge.classList.toggle("active", totalQty > 0);
    badge.classList.remove("bounce");
    void badge.offsetWidth;
    badge.classList.add("bounce");
  }
}

function addToCart(product, qty = 1) {
  const cleanId = product.id.trim();
  const existing = cart.find((i) => i.id.trim() === cleanId);

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: cleanId, qty: qty });
  }
  saveCart();
  updateCartBadge();
  showToast("Produk ditambahkan ke keranjang");
}

function updateQty(id, delta) {
  const item = cart.find((i) => i.id.trim() === id.trim());
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((i) => i.id.trim() !== id.trim());
  saveCart();
  updateCartBadge();
  renderCartItems();
}

function removeFromCart(id) {
  cart = cart.filter((i) => i.id.trim() !== id.trim());
  saveCart();
  updateCartBadge();
  renderCartItems();
}

function renderCartItems() {
  const cartList = document.getElementById("cartList");
  const cartEmpty = document.getElementById("cartEmpty");
  const cartFoot = document.getElementById("cartFoot");
  const cartSubtotal = document.getElementById("cartSubtotal");

  // Self-healing: filter hanya item yang produknya ada
  const validCart = cart.filter((item) =>
    products.find((p) => p.id.trim() === item.id.trim()),
  );
  if (validCart.length !== cart.length) {
    cart = validCart;
    saveCart();
    updateCartBadge();
  }

  if (cart.length === 0) {
    if (cartList) cartList.innerHTML = "";
    if (cartEmpty) cartEmpty.hidden = false;
    if (cartFoot) cartFoot.hidden = true;
    if (cartSubtotal) cartSubtotal.textContent = "Rp 0";
    return;
  }

  if (cartEmpty) cartEmpty.hidden = true;
  if (cartFoot) cartFoot.hidden = false;

  let total = 0;

  if (cartList) {
    cartList.innerHTML = cart
      .map((item) => {
        const p = products.find((x) => x.id.trim() === item.id.trim());
        if (!p) return "";
        const priceTotal = p.price * (item.qty || 1);
        total += priceTotal;
        return `
          <li class="cart-item" data-id="${p.id.trim()}">
            <div class="cart-item-info">
              <h4>${p.name.trim()}</h4>
              <p class="cart-item-size">${p.size.trim()}</p>
              <div class="cart-item-qty">
                <button class="qty-btn" data-act="minus" data-id="${p.id.trim()}">−</button>
                <span>${item.qty || 1}</span>
                <button class="qty-btn" data-act="plus" data-id="${p.id.trim()}">+</button>
              </div>
            </div>
            <div class="cart-item-right">
              <strong>${formatRp(priceTotal)}</strong>
              <button class="cart-remove" data-id="${p.id.trim()}">✕</button>
            </div>
          </li>
        `;
      })
      .join("");
  }

  if (cartSubtotal) cartSubtotal.textContent = formatRp(total);
}

function openCart() {
  const cartDrawer = document.getElementById("cartDrawer");
  if (cartDrawer) {
    cartDrawer.classList.add("open");
    document.body.classList.add("locked");
    renderCartItems();
  }
}

function closeCart() {
  const cartDrawer = document.getElementById("cartDrawer");
  if (cartDrawer) {
    cartDrawer.classList.remove("open");
    document.body.classList.remove("locked");
  }
}

/* ---------- 6. UNIVERSAL MOBILE MENU (Dengan Submenu) ---------- */
function initMobileMenu() {
  const mobileToggle = document.getElementById("mobileToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  if (!mobileToggle || !mobileMenu) return;

  // Toggle buka/tutup menu utama
  mobileToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
    mobileToggle.classList.toggle("active");
  });

  // Toggle submenu (Services, Concern, Product)
  const submenuButtons = mobileMenu.querySelectorAll("[data-submenu]");
  submenuButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const submenuId = btn.dataset.submenu;
      const submenu = document.getElementById(`submenu-${submenuId}`);
      if (!submenu) return;

      const isOpen = submenu.classList.contains("is-open");

      // Tutup semua submenu lain
      mobileMenu
        .querySelectorAll(".mobile-submenu")
        .forEach((sm) => sm.classList.remove("is-open"));
      mobileMenu
        .querySelectorAll("[data-submenu]")
        .forEach((b) => b.classList.remove("is-open"));

      // Buka submenu yang diklik (jika sebelumnya tertutup)
      if (!isOpen) {
        submenu.classList.add("is-open");
        btn.classList.add("is-open");
      }
    });
  });

  // Tutup menu saat link submenu diklik
  mobileMenu.querySelectorAll(".mobile-submenu a").forEach((a) => {
    a.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      mobileToggle.classList.remove("active");
    });
  });

  // Tutup menu saat link biasa diklik (Locations, Booking)
  mobileMenu.querySelectorAll("a.mobile-nav-link").forEach((a) => {
    a.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      mobileToggle.classList.remove("active");
    });
  });
}

/* ---------- 7. EVENT LISTENERS ---------- */
document.addEventListener("DOMContentLoaded", function () {
  // Inisialisasi
  renderProductPage();
  initMobileMenu();

  // Quantity Selector
  const qtyInput = document.getElementById("qtyInput");
  const qtyMinus = document.getElementById("qtyMinus");
  const qtyPlus = document.getElementById("qtyPlus");

  if (qtyMinus) {
    qtyMinus.addEventListener("click", () => {
      if (currentQty > 1) {
        currentQty--;
        if (qtyInput) qtyInput.value = currentQty;
      }
    });
  }
  if (qtyPlus) {
    qtyPlus.addEventListener("click", () => {
      if (currentQty < 99) {
        currentQty++;
        if (qtyInput) qtyInput.value = currentQty;
      }
    });
  }

  // Add to Cart Button (Main Product)
  const addToCartBtn = document.getElementById("addToCartBtn");
  if (addToCartBtn) {
    addToCartBtn.addEventListener("click", () => {
      if (currentProduct) {
        addToCart(currentProduct, currentQty);
      }
    });
  }

  // Cart Drawer Toggle
  const cartBtn = document.getElementById("cartBtn");
  const cartClose = document.getElementById("cartClose");
  const cartOverlay = document.getElementById("cartOverlay");

  if (cartBtn) cartBtn.addEventListener("click", openCart);
  if (cartClose) cartClose.addEventListener("click", closeCart);
  if (cartOverlay) cartOverlay.addEventListener("click", closeCart);

  // Cart Items Events (Delegation)
  const cartListEl = document.getElementById("cartList");
  if (cartListEl) {
    cartListEl.addEventListener("click", (e) => {
      const qtyBtn = e.target.closest(".qty-btn");
      if (qtyBtn) {
        updateQty(qtyBtn.dataset.id, qtyBtn.dataset.act === "plus" ? 1 : -1);
        return;
      }
      const rm = e.target.closest(".cart-remove");
      if (rm) removeFromCart(rm.dataset.id);
    });
  }

  // Add to Cart Delegation (for Related Products)
  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest(".btn-add-cart");
    if (addBtn) {
      e.preventDefault();
      const product = getProductById(addBtn.dataset.id);
      if (product) addToCart(product, 1);
    }
  });

  // Checkout Button
  const checkoutBtn = document.getElementById("checkoutBtn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      if (cart.length === 0) return;
      let msg = "Halo House Of David, saya ingin order:%0A%0A";
      let total = 0;
      cart.forEach((item) => {
        const p = products.find((x) => x.id.trim() === item.id.trim());
        if (!p) return;
        total += p.price * (item.qty || 1);
        msg += `• ${p.name.trim()} (${p.size.trim()}) x${item.qty || 1} = ${formatRp(p.price * (item.qty || 1))}%0A`;
      });
      msg += `%0A*Total: ${formatRp(total)}*`;
      window.open(`https://wa.me/628113250929?text=${msg}`, "_blank");
    });
  }
});
