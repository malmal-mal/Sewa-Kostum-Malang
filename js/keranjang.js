document.addEventListener("DOMContentLoaded", () => {
  if (!getCurrentUser()) {
    window.location.href = "masuk.html";
    return;
  }

  initGlobalLayout("keranjang");

  // Seed contoh item keranjang jika pengguna baru pertama kali membuka keranjang
  let cart = getCart();
  if (cart.length === 0 && !localStorage.getItem("skm_cart_initialized_" + getCurrentUser().email)) {
    cart = [
      {
        id: "kimono",
        name: "Kimono",
        image: "img/kimono.png",
        unitPrice: 35000,
        duration: 1,
        dateRange: "24 Nov - 25 Nov 2026",
        qty: 1,
        selected: true
      },
      {
        id: "prince",
        name: "Prince",
        image: "img/prince.png",
        unitPrice: 50000,
        duration: 2,
        dateRange: "24 Nov - 26 Nov 2026",
        qty: 1,
        selected: true
      },
      {
        id: "harry-potter",
        name: "Harry Potter",
        image: "img/harry-potter.png",
        unitPrice: 35000,
        duration: 1,
        dateRange: "24 Nov - 25 Nov 2026",
        qty: 1,
        selected: false
      }
    ];
    localStorage.setItem("skm_cart_initialized_" + getCurrentUser().email, "true");
    saveCart(cart);
  }

  renderCartPage();

  document.getElementById("checkSelectAll").addEventListener("change", (e) => {
    const checked = e.target.checked;
    const items = getCart().map((item) => ({ ...item, selected: checked }));
    saveCart(items);
    renderCartPage();
  });

  document.getElementById("btnDeleteSelected").addEventListener("click", () => {
    const remaining = getCart().filter((item) => !item.selected);
    saveCart(remaining);
    renderCartPage();
  });

  document.getElementById("btnLanjutPembayaran").addEventListener("click", () => {
    const selectedItems = getCart().filter((item) => item.selected);
    if (selectedItems.length === 0) {
      alert("Silakan centang minimal 1 kostum yang ingin disewa.");
      return;
    }
    window.location.href = "pembayaran.html?mode=cart";
  });
});

function renderCartPage() {
  const cart = getCart();
  const listEl = document.getElementById("keranjangItemsList");
  const selectAllEl = document.getElementById("checkSelectAll");

  if (cart.length === 0) {
    listEl.innerHTML = `<div class="cart-item-card"><p>Keranjang sewa masih kosong. <a href="katalog.html" style="color:#1B3B14; font-weight:700; text-decoration:underline;">Pilih kostum di Katalog</a></p></div>`;
    selectAllEl.checked = false;
    updateSummaryBox([]);
    return;
  }

  selectAllEl.checked = cart.every((i) => i.selected);

  listEl.innerHTML = cart
    .map(
      (item, idx) => `
      <div class="cart-item-card">
        <input type="checkbox" ${item.selected ? "checked" : ""} onchange="toggleCartItem(${idx})">
        <div class="cart-item-img">
          <img src="${item.image}" alt="${item.name}" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2260%22 height=%2260%22><rect width=%2260%22 height=%2260%22 fill=%22%23FDF3EB%22/><text x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-size=%229%22 fill=%22%23935656%22>${item.name}</text></svg>'">
        </div>
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <div class="cart-item-price">${formatRupiah(item.unitPrice)}</div>
          <div class="cart-item-badges">
            <span class="mini-badge">${item.duration} Hari</span>
            <span class="mini-badge">${item.dateRange}</span>
          </div>
          <a href="detail.html?id=${item.id}" class="btn-ubah-tanggal">Ubah Durasi / Tanggal</a>
        </div>
        <div class="cart-item-controls">
          <button type="button" class="btn-trash" onclick="removeCartItem(${idx})" title="Hapus">🗑️</button>
          <div class="qty-box">
            <button type="button" onclick="changeCartQty(${idx}, -1)">-</button>
            <span>${item.qty}</span>
            <button type="button" onclick="changeCartQty(${idx}, 1)">+</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");

  updateSummaryBox(cart.filter((i) => i.selected));
}

function toggleCartItem(idx) {
  const cart = getCart();
  cart[idx].selected = !cart[idx].selected;
  saveCart(cart);
  renderCartPage();
}

function changeCartQty(idx, delta) {
  const cart = getCart();
  cart[idx].qty = Math.max(1, cart[idx].qty + delta);
  saveCart(cart);
  renderCartPage();
}

function removeCartItem(idx) {
  const cart = getCart();
  cart.splice(idx, 1);
  saveCart(cart);
  renderCartPage();
}

function updateSummaryBox(selectedItems) {
  const count = selectedItems.reduce((sum, i) => sum + i.qty, 0);
  const total = selectedItems.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);

  document.getElementById("ringkasanSubtitle").textContent = `Subtotal (${count} Kostum)`;
  document.getElementById("ringkasanBreakdown").innerHTML = selectedItems
    .map(
      (i) => `
      <div class="breakdown-line">
        <span>+ ${i.name} (${i.qty}x)</span>
        <span>${formatRupiah(i.unitPrice * i.qty)}</span>
      </div>
    `
    )
    .join("");
  document.getElementById("ringkasanTotalAmount").textContent = formatRupiah(total);
}