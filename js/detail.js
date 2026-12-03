const MONTHS_ID = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
let currentCostume = COSTUME_DATA[0];
let selectedYear = 2026;
let selectedMonth = 11; // Desember 2026
let selectedStartDay = 5;
let durationDays = 1;

document.addEventListener("DOMContentLoaded", () => {
  initGlobalLayout("katalog");

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const found = COSTUME_DATA.find((c) => c.id === id);
  if (found) currentCostume = found;

  // Populate info produk
  document.getElementById("detailTitle").textContent = currentCostume.name;
  document.getElementById("detailPrice").textContent = `${formatRupiah(currentCostume.price)} /Hari`;
  document.getElementById("detailSize").textContent = currentCostume.sizeInfo;
  document.getElementById("detailTags").innerHTML = `
    <span class="tag-pill">${currentCostume.age}</span>
    <span class="tag-pill">${currentCostume.category}</span>
  `;

  const imgEl = document.getElementById("detailImg");
  imgEl.src = currentCostume.image;
  imgEl.alt = currentCostume.name;
  imgEl.onerror = function () {
    this.src = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220"><rect width="220" height="220" fill="%23FDF3EB"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="16" fill="%23935656">${currentCostume.name}</text></svg>`;
  };

  initCalendarControls();
  renderCalendar();
  updateRentalSummary();

  document.getElementById("btnDurMinus").addEventListener("click", () => {
    if (durationDays > 1) {
      durationDays--;
      renderCalendar();
      updateRentalSummary();
    }
  });

  document.getElementById("btnDurPlus").addEventListener("click", () => {
    durationDays++;
    renderCalendar();
    updateRentalSummary();
  });

  // Tombol Tambah Keranjang (Hanya untuk akun yang sudah Masuk)
  document.getElementById("btnAddToCart").addEventListener("click", () => {
    const orderObj = buildOrderItem();
    if (addToCart(orderObj)) {
      alert(`"${currentCostume.name}" berhasil ditambahkan ke Keranjang Sewa!`);
    }
  });

  // Tombol Sewa Sekarang (Hanya untuk akun yang sudah Masuk)
  document.getElementById("btnSewaSekarang").addEventListener("click", () => {
    if (!requireAuth()) return;
    const orderObj = buildOrderItem();
    localStorage.setItem("skm_direct_checkout", JSON.stringify([orderObj]));
    window.location.href = "pembayaran.html?mode=direct";
  });
});

function initCalendarControls() {
  const mSelect = document.getElementById("calMonthSelect");
  const ySelect = document.getElementById("calYearSelect");

  mSelect.innerHTML = MONTHS_ID.map(
    (m, idx) => `<option value="${idx}" ${idx === selectedMonth ? "selected" : ""}>${m}</option>`
  ).join("");

  ySelect.innerHTML = [2026, 2027]
    .map((y) => `<option value="${y}" ${y === selectedYear ? "selected" : ""}>${y}</option>`)
    .join("");

  mSelect.addEventListener("change", (e) => {
    selectedMonth = parseInt(e.target.value, 10);
    selectedStartDay = 1;
    renderCalendar();
    updateRentalSummary();
  });

  ySelect.addEventListener("change", (e) => {
    selectedYear = parseInt(e.target.value, 10);
    renderCalendar();
    updateRentalSummary();
  });
}

function renderCalendar() {
  const grid = document.getElementById("calendarDaysGrid");
  const firstDay = new Date(selectedYear, selectedMonth, 1).getDay();
  const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();

  let html = "";
  for (let i = 0; i < firstDay; i++) {
    html += `<div class="cal-day empty"></div>`;
  }

  const endDay = selectedStartDay + durationDays - 1;
  for (let d = 1; d <= daysInMonth; d++) {
    let cls = "cal-day";
    if (d === selectedStartDay || d === endDay) {
      cls += " selected";
    } else if (d > selectedStartDay && d < endDay) {
      cls += " in-range";
    }
    html += `<div class="${cls}" onclick="selectStartDay(${d})">${d}</div>`;
  }

  grid.innerHTML = html;
}

function selectStartDay(day) {
  selectedStartDay = day;
  renderCalendar();
  updateRentalSummary();
}

function calculateTotalPrice() {
  // Hari pertama = harga dasar kostum; tambahan hari = Rp 15.000/hari sesuai kebijakan FAQ
  const extraDays = Math.max(0, durationDays - 1);
  return currentCostume.price + extraDays * 15000;
}

function getFormattedDateRange() {
  const startDate = new Date(selectedYear, selectedMonth, selectedStartDay);
  const endDate = new Date(selectedYear, selectedMonth, selectedStartDay + durationDays);
  const startStr = `${startDate.getDate()} ${MONTHS_ID[startDate.getMonth()]} ${startDate.getFullYear()}`;
  const endStr = `${endDate.getDate()} ${MONTHS_ID[endDate.getMonth()]} ${endDate.getFullYear()}`;
  return { startStr, endStr, fullRange: `${startStr} - ${endStr}` };
}

function updateRentalSummary() {
  document.getElementById("durationValue").textContent = durationDays;
  const { startStr, fullRange } = getFormattedDateRange();
  const totalCost = calculateTotalPrice();

  document.getElementById("selectedDateText").textContent = startStr;
  document.getElementById("summaryProductName").textContent = `1 x ${currentCostume.name} All Size`;
  document.getElementById("summaryDateRange").textContent = `Durasi ${durationDays} Hari (${fullRange})`;
  document.getElementById("totalRentCost").textContent = formatRupiah(totalCost);
}

function buildOrderItem() {
  const { fullRange } = getFormattedDateRange();
  return {
    id: currentCostume.id,
    name: currentCostume.name,
    image: currentCostume.image,
    unitPrice: calculateTotalPrice(),
    duration: durationDays,
    dateRange: fullRange,
    qty: 1,
    selected: true
  };
}