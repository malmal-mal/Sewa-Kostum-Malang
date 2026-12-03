document.addEventListener("DOMContentLoaded", () => {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = "masuk.html";
    return;
  }

  initGlobalLayout("riwayat");

  const historyKey = "skm_orders_" + user.email;
  let orders = JSON.parse(localStorage.getItem(historyKey) || "null");

  if (!orders) {
    orders = [
      {
        orderCode: "#SKM123",
        name: "Kostum Resident Evil",
        image: "img/penyihir.png",
        totalPrice: 35000,
        age: "Dewasa",
        durationText: "3 Hari",
        dateRange: "7 - 9 Desember 2026",
        status: "Sedang Diproses",
        step: 2
      },
      {
        orderCode: "#SKM124",
        name: "Nurse",
        image: "img/nurse.png",
        totalPrice: 50000,
        age: "Dewasa",
        durationText: "3 Hari",
        dateRange: "7 - 9 Desember 2026",
        status: "Sedang Diproses",
        step: 2
      },
      {
        orderCode: "#SKM125",
        name: "Angel Of Death",
        image: "img/vampire.png",
        totalPrice: 60000,
        age: "Anak",
        durationText: "3 Hari",
        dateRange: "24 - 26 November 2026",
        status: "Selesai",
        step: 4
      }
    ];
    localStorage.setItem(historyKey, JSON.stringify(orders));
  }

  renderOrdersList(orders);
});

function renderOrdersList(orders) {
  const container = document.getElementById("riwayatListContainer");
  container.innerHTML = orders
    .map(
      (ord, idx) => `
      <div class="riwayat-card">
        <div class="riwayat-card-top-bar">${ord.orderCode} &nbsp; ${ord.dateRange}</div>
        <div class="riwayat-card-body">
          <div class="riwayat-left">
            <div class="riwayat-img">
              <img src="${ord.image}" alt="${ord.name}" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2255%22 height=%2255%22><rect width=%2255%22 height=%2255%22 fill=%22%23FDF3EB%22/><text x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-size=%228%22 fill=%22%23935656%22>${ord.name}</text></svg>'">
            </div>
            <div class="riwayat-info">
              <h4>${ord.name}</h4>
              <div class="riwayat-price">${formatRupiah(ord.totalPrice)}</div>
              <div class="riwayat-badges">
                <span>${ord.age}</span>
                <span>${ord.durationText}</span>
              </div>
            </div>
          </div>

          <div class="riwayat-right">
            <span class="status-pill">${ord.status}</span>
            ${
              ord.status === "Selesai"
                ? `<a href="katalog.html" class="btn-riwayat-action">Sewa Lagi</a>`
                : `<button type="button" class="btn-riwayat-action" id="btnToggleDetail-${idx}" onclick="toggleTracker(${idx})">Lihat Detail</button>`
            }
          </div>
        </div>

        <div class="riwayat-tracker" id="tracker-${idx}">
          <div class="tracker-steps">
            <div class="tracker-step ${ord.step >= 1 ? "done" : ""}">
              <div class="tracker-dot"></div>
              <span>Menunggu Konfirmasi</span>
            </div>
            <div class="tracker-step ${ord.step >= 2 ? "done" : ""}">
              <div class="tracker-dot"></div>
              <span>Diproses</span>
            </div>
            <div class="tracker-step ${ord.step >= 3 ? "done" : ""}">
              <div class="tracker-dot"></div>
              <span>Siap Diambil</span>
            </div>
            <div class="tracker-step ${ord.step >= 4 ? "done" : ""}">
              <div class="tracker-dot"></div>
              <span>Selesai</span>
            </div>
          </div>
          <button type="button" class="btn-sembunyikan" onclick="toggleTracker(${idx})">Sembunyikan</button>
        </div>
      </div>
    `
    )
    .join("");
}

function toggleTracker(idx) {
  const tracker = document.getElementById("tracker-" + idx);
  const btn = document.getElementById("btnToggleDetail-" + idx);
  if (tracker) {
    tracker.classList.toggle("open");
    if (btn) {
      btn.style.display = tracker.classList.contains("open") ? "none" : "inline-block";
    }
  }
}