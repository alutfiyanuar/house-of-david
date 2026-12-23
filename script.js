/* ============================================================
   HOUSE OF DAVID — script.js (Main Page)
   Struktur: Variables → Helpers → Products → Cart → Mobile Menu → Hero → Concern → Events → Init
   ============================================================ */

/* ---------- 1. VARIABLES ---------- */
let activeFilter = "all";
let currentPage = 1;
const productsPerPage = 12;
let cart = JSON.parse(localStorage.getItem("hod_cart_v2") || "[]");

// Search state (BARU)
let searchKeyword = "";
let searchDebounceTimer = null;

/* ---------- 2. HELPER FUNCTIONS ---------- */
function formatRp(n) {
  if (!n) return "Rp 0";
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

/* ---------- 3. PRODUCT RENDERING ---------- */
function renderProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;
  const pagination = document.getElementById("pagination");
  grid.innerHTML = "";

  // Filter by category
  let filtered = products.filter(
    (p) => activeFilter === "all" || p.folder.trim() === activeFilter,
  );

  // Filter by search keyword (BARU)
  if (searchKeyword.trim()) {
    const keyword = searchKeyword.trim().toLowerCase();
    filtered = filtered.filter((p) => {
      const searchFields = [p.name, p.size, p.concern, p.folder, p.desc]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return searchFields.includes(keyword);
    });
  }

  // Update active tab
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.classList.remove("is-active");
    if (tab.dataset.cat === activeFilter) tab.classList.add("is-active");
  });

  // No results state (BARU)
  if (filtered.length === 0 && searchKeyword.trim()) {
    grid.innerHTML = `
      <div class="search-no-results">
        <h3>Produk Tidak Ditemukan</h3>
        <p>Tidak ada produk yang cocok dengan "<span class="keyword">${searchKeyword.trim()}</span>".</p>
        <button class="btn btn-primary" onclick="clearSearch()">Clear Search</button>
      </div>
    `;
    if (pagination) {
      pagination.classList.add("hidden");
      pagination.innerHTML = "";
    }
    updateSearchInfo();
    return;
  }

  const totalPages = Math.ceil(filtered.length / productsPerPage);
  if (currentPage > totalPages) currentPage = 1;

  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  const productsToShow = filtered.slice(startIndex, endIndex);

  productsToShow.forEach((p) => {
    const card = document.createElement("div");
    card.className = "product-card";
    const imgPath = `img/shop/${p.folder.trim()}/${p.id.trim()}/1.jpg`;

    card.innerHTML = `
      <a href="pages/product.html?id=${p.id.trim()}" class="product-img-link">
        <div class="product-img">
          <img src="${imgPath}" alt="${p.name}" loading="lazy"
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

  renderPagination(totalPages, pagination);
  updateSearchInfo();
}

/* ---------- 4. SEARCH INFO (BARU) ---------- */
function updateSearchInfo() {
  const infoEl = document.getElementById("searchInfo");
  if (!infoEl) return;

  if (!searchKeyword.trim()) {
    infoEl.innerHTML = "";
    return;
  }

  const count = document.querySelectorAll("#productGrid .product-card").length;
  if (count === 0) {
    infoEl.innerHTML = "";
  } else {
    infoEl.innerHTML = `Menampilkan <strong>${count}</strong> hasil untuk "<strong class="keyword">${searchKeyword.trim()}</strong>"`;
  }
}

function clearSearch() {
  const searchInput = document.getElementById("productSearch");
  const searchClear = document.getElementById("searchClear");
  if (searchInput) searchInput.value = "";
  if (searchClear) searchClear.hidden = true;
  searchKeyword = "";
  currentPage = 1;
  renderProducts();
  updateSearchInfo();
}

/* ---------- 5. PAGINATION ---------- */
function renderPagination(totalPages, container) {
  if (!container) return;
  if (totalPages <= 1) {
    container.classList.add("hidden");
    container.innerHTML = "";
    return;
  }

  container.classList.remove("hidden");
  container.innerHTML = "";

  const prevBtn = document.createElement("button");
  prevBtn.className = "pagination-btn prev";
  prevBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>`;
  prevBtn.disabled = currentPage === 1;
  prevBtn.onclick = () => {
    if (currentPage > 1) {
      currentPage--;
      renderProducts();
      scrollToProducts();
    }
  };
  container.appendChild(prevBtn);

  let startPage = Math.max(1, currentPage - 2);
  let endPage = Math.min(totalPages, startPage + 4);
  if (endPage - startPage < 4) startPage = Math.max(1, endPage - 4);

  if (startPage > 1) {
    const firstBtn = document.createElement("button");
    firstBtn.className = "pagination-btn";
    firstBtn.textContent = "1";
    firstBtn.onclick = () => {
      currentPage = 1;
      renderProducts();
      scrollToProducts();
    };
    container.appendChild(firstBtn);
    if (startPage > 2) {
      const ellipsis = document.createElement("span");
      ellipsis.textContent = "...";
      ellipsis.style.padding = "0 8px";
      ellipsis.style.color = "var(--text-soft)";
      container.appendChild(ellipsis);
    }
  }

  for (let i = startPage; i <= endPage; i++) {
    const pageBtn = document.createElement("button");
    pageBtn.className = `pagination-btn${i === currentPage ? " is-active" : ""}`;
    pageBtn.textContent = i;
    pageBtn.onclick = () => {
      currentPage = i;
      renderProducts();
      scrollToProducts();
    };
    container.appendChild(pageBtn);
  }

  if (endPage < totalPages) {
    if (endPage < totalPages - 1) {
      const ellipsis = document.createElement("span");
      ellipsis.textContent = "...";
      ellipsis.style.padding = "0 8px";
      ellipsis.style.color = "var(--text-soft)";
      container.appendChild(ellipsis);
    }
    const lastBtn = document.createElement("button");
    lastBtn.className = "pagination-btn";
    lastBtn.textContent = totalPages;
    lastBtn.onclick = () => {
      currentPage = totalPages;
      renderProducts();
      scrollToProducts();
    };
    container.appendChild(lastBtn);
  }

  const nextBtn = document.createElement("button");
  nextBtn.className = "pagination-btn next";
  nextBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>`;
  nextBtn.disabled = currentPage === totalPages;
  nextBtn.onclick = () => {
    if (currentPage < totalPages) {
      currentPage++;
      renderProducts();
      scrollToProducts();
    }
  };
  container.appendChild(nextBtn);
}

function scrollToProducts() {
  const shopSection = document.getElementById("shop");
  if (shopSection)
    shopSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------- 6. CART FUNCTIONALITY ---------- */
function saveCart() {
  localStorage.setItem("hod_cart_v2", JSON.stringify(cart));
}

function updateCartUI() {
  const badge = document.getElementById("cartBadge");
  if (badge) {
    const totalQty = cart.reduce((s, i) => s + i.qty, 0);
    badge.textContent = totalQty;
    badge.classList.toggle("active", totalQty > 0);
    badge.classList.remove("bounce");
    void badge.offsetWidth;
    badge.classList.add("bounce");
  }

  const cartList = document.getElementById("cartList");
  const cartEmpty = document.getElementById("cartEmpty");
  const cartFoot = document.getElementById("cartFoot");
  const cartSubtotal = document.getElementById("cartSubtotal");

  if (cart.length === 0) {
    if (cartList) cartList.innerHTML = "";
    if (cartEmpty) cartEmpty.hidden = false;
    if (cartFoot) cartFoot.hidden = true;
    if (cartSubtotal) cartSubtotal.textContent = "Rp 0";
    return;
  }

  if (cartEmpty) cartEmpty.hidden = true;
  if (cartFoot) cartFoot.hidden = false;

  let needsCleanup = false;
  let total = 0;

  if (cartList) {
    cartList.innerHTML = cart
      .map((item) => {
        const p = products.find((x) => x.id.trim() === item.id.trim());
        if (!p) {
          needsCleanup = true;
          return "";
        }
        const itemTotal = p.price * item.qty;
        total += itemTotal;
        return `
          <li class="cart-item" data-id="${p.id.trim()}">
            <div class="cart-item-info">
              <h4>${p.name.trim()}</h4>
              <p class="cart-item-size">${p.size.trim()}</p>
              <div class="cart-item-qty">
                <button class="qty-btn" data-act="minus" data-id="${p.id.trim()}">−</button>
                <span>${item.qty}</span>
                <button class="qty-btn" data-act="plus" data-id="${p.id.trim()}">+</button>
              </div>
            </div>
            <div class="cart-item-right">
              <strong>${formatRp(itemTotal)}</strong>
              <button class="cart-remove" data-id="${p.id.trim()}">✕</button>
            </div>
          </li>
        `;
      })
      .join("");
  }

  if (needsCleanup) {
    cart = cart.filter((item) =>
      products.find((x) => x.id.trim() === item.id.trim()),
    );
    saveCart();
    updateCartUI();
  }

  if (cartSubtotal) cartSubtotal.textContent = formatRp(total);
}

function addToCart(id, qty = 1) {
  const existing = cart.find((i) => i.id.trim() === id.trim());
  if (existing) existing.qty += qty;
  else cart.push({ id: id.trim(), qty });
  saveCart();
  updateCartUI();
  showToast("Produk ditambahkan ke keranjang");
}

function updateQty(id, delta) {
  const item = cart.find((i) => i.id.trim() === id.trim());
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((i) => i.id.trim() !== id.trim());
  saveCart();
  updateCartUI();
}

function removeFromCart(id) {
  cart = cart.filter((i) => i.id.trim() !== id.trim());
  saveCart();
  updateCartUI();
}

function openCart() {
  const cartDrawer = document.getElementById("cartDrawer");
  if (cartDrawer) {
    cartDrawer.classList.add("open");
    document.body.classList.add("locked");
    updateCartUI();
  }
}

function closeCart() {
  const cartDrawer = document.getElementById("cartDrawer");
  if (cartDrawer) {
    cartDrawer.classList.remove("open");
    document.body.classList.remove("locked");
  }
}

/* ---------- 7. MOBILE MENU ---------- */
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

/* ---------- 8. HERO SLIDESHOW ---------- */
function initHeroSlideshow() {
  const heroTrack = document.getElementById("heroTrack");
  const heroSlides = document.querySelectorAll(".hero-slide");
  if (!heroTrack || heroSlides.length === 0) return;

  const heroDotsContainer = document.getElementById("heroDots");
  const heroPrev = document.getElementById("heroPrev");
  const heroNext = document.getElementById("heroNext");
  let currentSlide = 0;
  const totalSlides = heroSlides.length;
  const SLIDE_INTERVAL = 5000;
  let slideTimer;

  heroDotsContainer.innerHTML = "";
  heroSlides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "hero-dot" + (i === 0 ? " is-active" : "");
    dot.dataset.index = i;
    heroDotsContainer.appendChild(dot);
  });

  const heroDots = document.querySelectorAll(".hero-dot");

  function goToSlide(index) {
    if (index < 0) index = totalSlides - 1;
    if (index >= totalSlides) index = 0;
    currentSlide = index;
    heroTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    heroDots.forEach((dot, i) =>
      dot.classList.toggle("is-active", i === currentSlide),
    );
  }

  function startAutoSlide() {
    slideTimer = setInterval(() => goToSlide(currentSlide + 1), SLIDE_INTERVAL);
  }
  function resetAutoSlide() {
    clearInterval(slideTimer);
    startAutoSlide();
  }

  if (heroNext)
    heroNext.addEventListener("click", () => {
      goToSlide(currentSlide + 1);
      resetAutoSlide();
    });
  if (heroPrev)
    heroPrev.addEventListener("click", () => {
      goToSlide(currentSlide - 1);
      resetAutoSlide();
    });
  heroDots.forEach((dot) =>
    dot.addEventListener("click", () => {
      goToSlide(parseInt(dot.dataset.index));
      resetAutoSlide();
    }),
  );

  const heroSlider = document.querySelector(".hero-slider");
  if (heroSlider) {
    heroSlider.addEventListener("mouseenter", () => clearInterval(slideTimer));
    heroSlider.addEventListener("mouseleave", startAutoSlide);
  }

  startAutoSlide();
}

/* ---------- 9. CONCERN HORIZONTAL SCROLL ---------- */
function initConcernScroll() {
  const concernGrid = document.getElementById("concernGrid");
  const concernPrevBtn = document.getElementById("concernPrev");
  const concernNextBtn = document.getElementById("concernNext");
  const progressBar = document.getElementById("concernProgressBar");
  if (!concernGrid || !concernPrevBtn || !concernNextBtn) return;

  concernPrevBtn.addEventListener("click", () => {
    const cardWidth = concernGrid.querySelector(".concern-card").offsetWidth;
    concernGrid.scrollBy({ left: -(cardWidth + 16) * 2, behavior: "smooth" });
  });

  concernNextBtn.addEventListener("click", () => {
    const cardWidth = concernGrid.querySelector(".concern-card").offsetWidth;
    concernGrid.scrollBy({ left: (cardWidth + 16) * 2, behavior: "smooth" });
  });

  function updateScrollState() {
    const scrollLeft = concernGrid.scrollLeft;
    const maxScroll = concernGrid.scrollWidth - concernGrid.clientWidth;
    concernPrevBtn.disabled = scrollLeft <= 0;
    concernNextBtn.disabled = scrollLeft >= maxScroll - 1;
    if (progressBar && maxScroll > 0) {
      const scrollPercent = scrollLeft / maxScroll;
      const barWidth = 20;
      const maxLeft = 100 - barWidth;
      const newLeft = scrollPercent * maxLeft;
      const parentWidth = progressBar.parentElement.offsetWidth;
      progressBar.style.transform = `translateX(${(newLeft / 100) * parentWidth}px)`;
    }
  }

  concernGrid.addEventListener("scroll", updateScrollState);
  updateScrollState();
}

/* ---------- 10. EVENT LISTENERS ---------- */
document.addEventListener("DOMContentLoaded", function () {
  // ===== INISIALISASI UNIVERSAL =====
  initMobileMenu();
  updateCartUI();

  // ===== AUTO-FILTER DARI URL =====
  const urlParams = new URLSearchParams(window.location.search);
  const categoryFromUrl = urlParams.get("category");
  if (categoryFromUrl) {
    activeFilter = categoryFromUrl;
    currentPage = 1;
    document.querySelectorAll(".tab").forEach((tab) => {
      tab.classList.remove("is-active");
      if (tab.dataset.cat === categoryFromUrl) tab.classList.add("is-active");
    });
    setTimeout(() => {
      const shopSection = document.getElementById("shop");
      if (shopSection)
        shopSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }

  // ===== SEARCH FUNCTIONALITY (BARU) =====
  const searchInput = document.getElementById("productSearch");
  const searchClear = document.getElementById("searchClear");

  if (searchInput) {
    // Auto-search dengan debounce 300ms
    searchInput.addEventListener("input", (e) => {
      const value = e.target.value;
      if (searchClear) searchClear.hidden = value.length === 0;

      clearTimeout(searchDebounceTimer);
      searchDebounceTimer = setTimeout(() => {
        searchKeyword = value;
        currentPage = 1;
        renderProducts();
      }, 300);
    });

    // Enter key: instant search
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        clearTimeout(searchDebounceTimer);
        searchKeyword = searchInput.value;
        currentPage = 1;
        renderProducts();
      }
    });
  }

  if (searchClear) {
    searchClear.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      searchClear.hidden = true;
      searchKeyword = "";
      currentPage = 1;
      renderProducts();
      if (searchInput) searchInput.focus();
    });
  }

  // ===== FILTER TABS =====
  const filterTabs = document.getElementById("filterTabs");
  if (filterTabs) {
    filterTabs.addEventListener("click", (e) => {
      const tab = e.target.closest(".tab");
      if (!tab) return;
      document
        .querySelectorAll(".tab")
        .forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");
      activeFilter = tab.dataset.cat;
      currentPage = 1;

      // Reset search saat ganti filter (BARU)
      searchKeyword = "";
      if (searchInput) searchInput.value = "";
      if (searchClear) searchClear.hidden = true;

      renderProducts();
      const newUrl =
        activeFilter === "all"
          ? window.location.pathname
          : `?category=${activeFilter}`;
      window.history.replaceState({}, "", newUrl);
    });
  }

  // ===== CART BUTTONS =====
  const cartBtn = document.getElementById("cartBtn");
  const cartClose = document.getElementById("cartClose");
  const cartOverlay = document.getElementById("cartOverlay");
  if (cartBtn) cartBtn.addEventListener("click", openCart);
  if (cartClose) cartClose.addEventListener("click", closeCart);
  if (cartOverlay) cartOverlay.addEventListener("click", closeCart);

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

  const checkoutBtn = document.getElementById("checkoutBtn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      if (cart.length === 0) return;
      let msg = "Halo House Of David, saya ingin order:%0A%0A";
      let total = 0;
      cart.forEach((item) => {
        const p = products.find((x) => x.id.trim() === item.id.trim());
        if (!p) return;
        total += p.price * item.qty;
        msg += `• ${p.name.trim()} (${p.size.trim()}) x${item.qty} = ${formatRp(p.price * item.qty)}%0A`;
      });
      msg += `%0A*Total: ${formatRp(total)}*`;
      window.open(`https://wa.me/628113250929?text=${msg}`, "_blank");
    });
  }

  // ===== ADD TO CART DELEGATION =====
  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest(
      ".btn-add-cart, .btn-add-to-cart, .btn-add-quick",
    );
    if (addBtn) {
      e.preventDefault();
      addToCart(addBtn.dataset.id, 1);
    }
  });

  // ===== HERO SLIDESHOW =====
  initHeroSlideshow();

  // ===== CONCERN SCROLL =====
  initConcernScroll();

  // ===== RENDER PRODUCTS =====
  renderProducts();
});
