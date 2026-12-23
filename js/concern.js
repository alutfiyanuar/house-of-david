/* ============================================================
   CONCERN PAGE — Logic
   Render konten concern dinamis berdasarkan URL parameter
   + Pagination untuk produk (8 per halaman)
   ============================================================ */

/* ---------- 1. VARIABLES ---------- */
let currentConcern = null;
let cart = JSON.parse(localStorage.getItem("hod_cart_v2") || "[]");

// Pagination state (TAMBAHAN BARU)
let concernFilteredProducts = [];
let concernCurrentPage = 1;
const CONCERN_PRODUCTS_PER_PAGE = 8;

/* ---------- 2. HELPER FUNCTIONS ---------- */
function formatRp(n) {
  if (n === null || n === undefined || isNaN(n)) return "Rp 0";
  return "Rp " + n.toLocaleString("id-ID");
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

/* ---------- 3. RENDER CONCERN PAGE ---------- */
function renderConcernPage(concernKey) {
  const data = concernData[concernKey];
  if (!data) {
    window.location.href = "../index.html#concern";
    return;
  }

  currentConcern = concernKey;
  document.title = `${data.title} — House Of David Salon`;

  // Render Hero
  const heroImg = document.getElementById("concernHeroImg");
  if (heroImg) {
    heroImg.src = data.heroImage;
    heroImg.alt = data.title;
  }
  const heroTitle = document.getElementById("concernHeroTitle");
  if (heroTitle) heroTitle.textContent = data.title;
  const heroSubtitle = document.getElementById("concernHeroSubtitle");
  if (heroSubtitle) heroSubtitle.textContent = data.subtitle;

  // Render Article
  const articleEl = document.getElementById("concernArticle");
  if (articleEl) articleEl.innerHTML = data.article;

  // Render Symptoms
  const symptomsEl = document.getElementById("concernSymptoms");
  if (symptomsEl && data.symptoms) {
    symptomsEl.innerHTML = data.symptoms
      .map(
        (s) => `
        <div class="symptom-card">
          <span class="symptom-icon">${s.icon}</span>
          <p class="symptom-text">${s.text}</p>
        </div>
      `,
      )
      .join("");
  }

  // Render Tips
  const tipsEl = document.getElementById("concernTips");
  if (tipsEl && data.tips) {
    tipsEl.innerHTML = data.tips
      .map(
        (tip, index) => `
        <div class="tip-item">
          <span class="tip-number">${index + 1}</span>
          <p class="tip-text">${tip}</p>
        </div>
      `,
      )
      .join("");
  }

  // Render Recommended Products (dengan pagination)
  renderConcernProducts(data.recommendedProducts);

  // Render Concern Navigation
  renderConcernNav(concernKey);
}

/* ---------- 4. RENDER PRODUCTS BY CONCERN (DENGAN PAGINATION) ---------- */
function renderConcernProducts(concernKey) {
  const grid = document.getElementById("concernProductGrid");
  if (!grid) return;

  // Filter produk berdasarkan concern (mendukung array & string)
  concernFilteredProducts = products.filter((p) => {
    if (!p.concern) return false;
    const target = concernKey.trim().toLowerCase();
    if (Array.isArray(p.concern)) {
      return p.concern.some((c) => c.trim().toLowerCase() === target);
    }
    return p.concern.trim().toLowerCase() === target;
  });

  // Reset page ke 1 setiap concern berubah
  concernCurrentPage = 1;

  // Render halaman saat ini
  renderConcernProductsPage();
}

// Fungsi baru: render produk untuk halaman saat ini
function renderConcernProductsPage() {
  const grid = document.getElementById("concernProductGrid");
  const paginationContainer = document.getElementById("concernPagination");
  if (!grid) return;

  if (concernFilteredProducts.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: var(--text-soft);">
        <p style="font-size: 1.1rem; margin-bottom: 16px;">Produk untuk concern ini akan segera hadir.</p>
        <a href="../index.html#shop" class="btn btn-primary">Lihat Semua Produk</a>
      </div>
    `;
    if (paginationContainer) {
      paginationContainer.classList.add("hidden");
      paginationContainer.innerHTML = "";
    }
    return;
  }

  const totalPages = Math.ceil(
    concernFilteredProducts.length / CONCERN_PRODUCTS_PER_PAGE,
  );

  if (concernCurrentPage > totalPages) concernCurrentPage = totalPages;
  if (concernCurrentPage < 1) concernCurrentPage = 1;

  const startIndex = (concernCurrentPage - 1) * CONCERN_PRODUCTS_PER_PAGE;
  const endIndex = startIndex + CONCERN_PRODUCTS_PER_PAGE;
  const productsToShow = concernFilteredProducts.slice(startIndex, endIndex);

  grid.innerHTML = "";
  productsToShow.forEach((p) => {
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

  renderConcernPagination(paginationContainer, totalPages);
}

// Fungsi baru: render pagination buttons
function renderConcernPagination(container, totalPages) {
  if (!container) return;

  if (totalPages <= 1) {
    container.classList.add("hidden");
    container.innerHTML = "";
    return;
  }

  container.classList.remove("hidden");
  container.innerHTML = "";

  // Previous button
  const prevBtn = document.createElement("button");
  prevBtn.className = "pagination-btn prev";
  prevBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>`;
  prevBtn.disabled = concernCurrentPage === 1;
  prevBtn.dataset.page = concernCurrentPage - 1;
  container.appendChild(prevBtn);

  // Page numbers
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) {
      container.appendChild(createPageButton(i));
    }
  } else {
    const pages = getPaginationRange(concernCurrentPage, totalPages);
    pages.forEach((p) => {
      if (p === "...") {
        const ellipsis = document.createElement("span");
        ellipsis.textContent = "...";
        ellipsis.style.padding = "0 8px";
        ellipsis.style.color = "var(--text-soft)";
        container.appendChild(ellipsis);
      } else {
        container.appendChild(createPageButton(p));
      }
    });
  }

  // Next button
  const nextBtn = document.createElement("button");
  nextBtn.className = "pagination-btn next";
  nextBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>`;
  nextBtn.disabled = concernCurrentPage === totalPages;
  nextBtn.dataset.page = concernCurrentPage + 1;
  container.appendChild(nextBtn);
}

function createPageButton(page) {
  const btn = document.createElement("button");
  btn.className = `pagination-btn${page === concernCurrentPage ? " is-active" : ""}`;
  btn.textContent = page;
  btn.dataset.page = page;
  return btn;
}

function getPaginationRange(current, total) {
  const range = [];
  const left = Math.max(2, current - 1);
  const right = Math.min(total - 1, current + 1);

  range.push(1);
  if (left > 2) range.push("...");
  for (let i = left; i <= right; i++) range.push(i);
  if (right < total - 1) range.push("...");
  if (total > 1) range.push(total);

  return range;
}

/* ---------- 5. RENDER CONCERN NAVIGATION ---------- */
function renderConcernNav(currentKey) {
  const navGrid = document.getElementById("concernNavGrid");
  if (!navGrid) return;

  navGrid.innerHTML = "";

  Object.keys(concernData).forEach((key) => {
    const data = concernData[key];
    const card = document.createElement("a");
    card.href = `concern.html?concern=${key}`;
    card.className = `concern-nav-card${key === currentKey ? " is-active" : ""}`;

    card.innerHTML = `
      <img src="${data.heroImage}" alt="${data.title}" loading="lazy" />
      <div class="concern-overlay">
        <h3>${data.title}</h3>
        <p>${data.subtitle}</p>
      </div>
    `;

    navGrid.appendChild(card);
  });
}

/* ---------- 6. CART FUNCTIONALITY ---------- */
function saveCart() {
  localStorage.setItem("hod_cart_v2", JSON.stringify(cart));
}

function updateCartBadge() {
  const badge = document.getElementById("cartBadge");
  if (badge) {
    const totalQty = cart.reduce((s, i) => s + (i.qty || 1), 0);
    badge.textContent = totalQty;
    badge.classList.toggle("active", totalQty > 0);
  }
}

function addToCart(id, qty = 1) {
  const product = products.find((p) => p.id.trim() === id.trim());
  if (!product) return;

  const existing = cart.find((i) => i.id.trim() === id.trim());
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: id.trim(), qty: qty });
  }
  saveCart();
  updateCartBadge();
  showToast("Produk ditambahkan ke keranjang");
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

function renderCartItems() {
  const cartList = document.getElementById("cartList");
  const cartEmpty = document.getElementById("cartEmpty");
  const cartFoot = document.getElementById("cartFoot");
  const cartSubtotal = document.getElementById("cartSubtotal");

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

/* ---------- 7. UNIVERSAL MOBILE MENU ---------- */
function initMobileMenu() {
  const mobileToggle = document.getElementById("mobileToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  if (!mobileToggle || !mobileMenu) return;

  mobileToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
    mobileToggle.classList.toggle("active");
  });

  const submenuButtons = mobileMenu.querySelectorAll("[data-submenu]");
  submenuButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const submenuId = btn.dataset.submenu;
      const submenu = document.getElementById(`submenu-${submenuId}`);
      if (!submenu) return;

      const isOpen = submenu.classList.contains("is-open");

      mobileMenu
        .querySelectorAll(".mobile-submenu")
        .forEach((sm) => sm.classList.remove("is-open"));
      mobileMenu
        .querySelectorAll("[data-submenu]")
        .forEach((b) => b.classList.remove("is-open"));

      if (!isOpen) {
        submenu.classList.add("is-open");
        btn.classList.add("is-open");
      }
    });
  });

  mobileMenu.querySelectorAll(".mobile-submenu a").forEach((a) => {
    a.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      mobileToggle.classList.remove("active");
    });
  });

  mobileMenu.querySelectorAll("a.mobile-nav-link").forEach((a) => {
    a.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      mobileToggle.classList.remove("active");
    });
  });
}

/* ---------- 8. EVENT LISTENERS ---------- */
document.addEventListener("DOMContentLoaded", function () {
  const urlParams = new URLSearchParams(window.location.search);
  const concernKey = urlParams.get("concern");

  if (concernKey && concernData[concernKey]) {
    renderConcernPage(concernKey);
  } else {
    renderConcernPage("sensitive");
  }

  initMobileMenu();
  updateCartBadge();

  // ===== PAGINATION EVENT DELEGATION (TAMBAHAN BARU) =====
  const paginationContainer = document.getElementById("concernPagination");
  if (paginationContainer) {
    paginationContainer.addEventListener("click", (e) => {
      const btn = e.target.closest(".pagination-btn");
      if (!btn || btn.disabled) return;

      const newPage = parseInt(btn.dataset.page, 10);
      if (isNaN(newPage)) return;

      concernCurrentPage = newPage;
      renderConcernProductsPage();

      const gridSection = document.getElementById("concernProducts");
      if (gridSection) {
        gridSection.scrollIntoView({ behavior: "smooth", block: "start" });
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

  // Cart Items Events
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

  // Add to Cart Delegation
  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest(".btn-add-cart");
    if (addBtn) {
      e.preventDefault();
      addToCart(addBtn.dataset.id, 1);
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
