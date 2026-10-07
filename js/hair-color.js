/* ============================================================
   HAIR COLOR PAGE — Logic
   Toggle: Root Color | Basic Color | Fashion Color | Glossy Top
   Sub-toggle: Female/Male untuk Basic Color
   ============================================================ */

/* ---------- 1. VARIABLES ---------- */
let cart = JSON.parse(localStorage.getItem("hod_cart_v2") || "[]");

/* ---------- 2. HELPER ---------- */
function formatRp(n) {
  if (n === null || n === undefined || n === "-") return "-";
  return "Rp " + n.toLocaleString("id-ID");
}

/* ---------- 3. SWITCH SERVICE SECTION ---------- */
function switchService(service) {
  document.querySelectorAll(".service-content-section").forEach((section) => {
    section.hidden = true;
  });
  const target = document.getElementById(`section-${service}`);
  if (target) target.hidden = false;
}

/* ---------- 4. CART FUNCTIONALITY ---------- */
function saveCart() {
  localStorage.setItem("hod_cart_v2", JSON.stringify(cart));
}

function updateCartBadge() {
  const badge = document.getElementById("cartBadge");
  if (badge) {
    const totalQty = cart.reduce((s, i) => s + i.qty, 0);
    badge.textContent = totalQty;
    badge.classList.toggle("active", totalQty > 0);
  }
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

  if (!cart || cart.length === 0) {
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
    updateCartBadge();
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

/* ---------- 5. UNIVERSAL MOBILE MENU (Dengan Submenu) ---------- */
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

/* ---------- 6. EVENT LISTENERS ---------- */
document.addEventListener("DOMContentLoaded", function () {
  updateCartBadge();
  initMobileMenu(); // ← INI YANG HILANG!

  // Toggle Layanan Utama
  const serviceTabs = document.getElementById("serviceTabs");
  if (serviceTabs) {
    serviceTabs.addEventListener("click", (e) => {
      const tab = e.target.closest(".toggle-tab-minimal");
      if (!tab) return;

      document
        .querySelectorAll("#serviceTabs .toggle-tab-minimal")
        .forEach((t) => {
          t.classList.remove("is-active");
        });
      tab.classList.add("is-active");

      switchService(tab.dataset.service);
    });
  }

  // Sub-toggle Female/Male untuk Basic Color
  const basicColorGenderTabs = document.getElementById("basicColorGenderTabs");
  if (basicColorGenderTabs) {
    basicColorGenderTabs.addEventListener("click", (e) => {
      const tab = e.target.closest(".toggle-tab-minimal");
      if (!tab) return;

      document
        .querySelectorAll("#basicColorGenderTabs .toggle-tab-minimal")
        .forEach((t) => {
          t.classList.remove("is-active");
        });
      tab.classList.add("is-active");

      const gender = tab.dataset.gender;
      const femaleTable = document.getElementById("basicColorFemale");
      const maleTable = document.getElementById("basicColorMale");

      if (femaleTable && maleTable) {
        if (gender === "female") {
          femaleTable.hidden = false;
          maleTable.hidden = true;
        } else {
          femaleTable.hidden = true;
          maleTable.hidden = false;
        }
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
        total += p.price * item.qty;
        msg += `• ${p.name.trim()} (${p.size.trim()}) x${item.qty} = ${formatRp(p.price * item.qty)}%0A`;
      });
      msg += `%0A*Total: ${formatRp(total)}*`;
      window.open(`https://wa.me/628113250929?text=${msg}`, "_blank");
    });
  }
});
