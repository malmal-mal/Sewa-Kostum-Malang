let checkoutItems = [];
let hasBukti = false;
let hasIdentitas = false;

document.addEventListener("DOMContentLoaded", () => {
  if (!getCurrentUser()) {
    window.location.href = "masuk.html";
    return;
  }

  initGlobalLayout("pembayaran");

  const params = new URLSearchParams(window.location.search);
  const mode = params.get("mode");

  if (mode === "direct") {
    checkoutItems = JSON.parse(localStorage.getItem("skm_direct_checkout") || "[]");
  } else {
    checkoutItems = getCart().filter((i) => i.selected);
  }

  if (checkoutItems.length === 0) {
    checkoutItems = [
      {
        id: "racoon",
        name: "Racoon",
        image: "img/racoon.png",
        unitPrice: 78000,
        duration: 4,
        dateRange: "24 Nov - 28 Nov 2026",
        qty: 1
      }
    ];
  }

  renderOrderPreview();

  document.getElementById("inputBuktiBayar").addEventListener("change", function () {
    if (this.files && this.files[0]) {
      hasBukti = true;
      const lbl = document.getElementById("labelBuktiBayar");
      lbl.textContent = "Bukti Terpilih: " + this.files[0].name;
      lbl.parentElement.classList.add("uploaded");
    }
  });

  document.getElementById("inputFotoIdentitas").addEventListener("change", function () {
    if (this.files && this.files[0]) {
      hasIdentitas = true;
      const lbl = document.getElementById("labelFotoIdentitas");
      lbl.textContent = "Identitas Terpilih: " + this.files[0].name;
      lbl.parentElement.classList.add("uploaded");
    }
  });

  document.getElementById("btnSubmitPayment").addEventListener("click", () => {
    if (!hasIdentitas) {
      alert("Mohon lampirkan foto identitas untuk jaminan sewa terlebih dahulu.");
      return;
    }

    const user = getCurrentUser();
    const historyKey = "skm_orders_" + user.email;
    const existingOrders = JSON.parse(localStorage.getItem(historyKey) || "[]");

    checkoutItems.forEach((item, index) => {
      const code = "#SKM" + Math.floor(100 + Math.random() * 899 + index);
      existingOrders.unshift({
        orderCode: code,
        name: item.name,
        image: item.image,
        totalPrice: item.unitPrice * item.qty,
        age: "Dewasa",
        durationText: `${item.duration} Hari`,
        dateRange: item.dateRange,
        status: "Sedang Diproses",
        step: 2 // 1: Menunggu Konfirmasi, 2: Diproses, 3: Siap Diambil, 4: Selesai
      });
    });

    localStorage.setItem(historyKey, JSON.stringify(existingOrders));

    // Hapus item yang sudah dibayar dari keranjang jika mode cart
    if (mode !== "direct") {
      const remaining = getCart().filter((i) => !i.selected);
      saveCart(remaining);
    }

    alert("Pesanan & bukti berhasil dikirim! Admin akan segera mengonfirmasi orderanmu.");
    window.location.href = "riwayat.html";
  });
});

function renderOrderPreview() {
  const first = checkoutItems[0];
  const totalAmount = checkoutItems.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
  const titleText =
    checkoutItems.length > 1 ? `${first.name} (+${checkoutItems.length - 1} kostum lainnya)` : first.name;

  document.getElementById("orderPreviewCard").innerHTML = `
    <img src="${first.image}" alt="${first.name}" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2270%22 height=%2270%22><rect width=%2270%22 height=%2270%22 fill=%22%23FDF3EB%22/><text x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-size=%2210%22 fill=%22%23935656%22>${first.name}</text></svg>'">
    <div class="order-preview-details">
      <h4>${titleText}</h4>
      <p>• All Size<br>• ${first.dateRange}</p>
      <div class="order-preview-total">${formatRupiah(totalAmount)}</div>
    </div>
  `;
}