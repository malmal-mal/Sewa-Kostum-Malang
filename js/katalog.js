let pendingAge = "";
let pendingCategory = "";
let appliedAge = "";
let appliedCategory = "";
let searchQuery = "";
let currentPage = 1;
const ITEMS_PER_PAGE = 12;

document.addEventListener("DOMContentLoaded", () => {
  initGlobalLayout("katalog");

  // Baca parameter URL jika datang dari Kategori Beranda atau Pencarian Navbar
  const params = new URLSearchParams(window.location.search);
  if (params.get("kategori")) {
    pendingCategory = params.get("kategori");
    appliedCategory = pendingCategory;
    document.getElementById("selectedCatLabel").textContent = appliedCategory;
  }
  if (params.get("search")) {
    searchQuery = params.get("search").toLowerCase();
    const navInput = document.getElementById("globalSearchInput");
    if (navInput) navInput.value = params.get("search");
  }

  setupDropdown("ageDropdownWrapper", "ageTrigger", "ageOptions", "selectedAgeLabel", (val) => {
    pendingAge = val;
  });

  setupDropdown("catDropdownWrapper", "catTrigger", "catOptions", "selectedCatLabel", (val) => {
    pendingCategory = val;
  });

  document.getElementById("btnTerapkanFilter").addEventListener("click", () => {
    appliedAge = pendingAge;
    appliedCategory = pendingCategory;
    currentPage = 1;
    renderCatalog();
  });

  document.getElementById("btnResetFilter").addEventListener("click", () => {
    pendingAge = "";
    pendingCategory = "";
    appliedAge = "";
    appliedCategory = "";
    searchQuery = "";
    currentPage = 1;
    document.getElementById("selectedAgeLabel").textContent = "Semua Umur";
    document.getElementById("selectedCatLabel").textContent = "Semua Kategori";
    const navInput = document.getElementById("globalSearchInput");
    if (navInput) navInput.value = "";
    renderCatalog();
  });

  renderCatalog();
});

function setupDropdown(wrapperId, triggerId, optionsId, labelId, onSelect) {
  const wrapper = document.getElementById(wrapperId);
  const trigger = document.getElementById(triggerId);
  const options = document.getElementById(optionsId);
  const label = document.getElementById(labelId);

  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    document.querySelectorAll(".custom-select-wrapper").forEach((el) => {
      if (el !== wrapper) el.classList.remove("open");
    });
    wrapper.classList.toggle("open");
  });

  options.querySelectorAll(".option-item").forEach((opt) => {
    opt.addEventListener("click", () => {
      const val = opt.getAttribute("data-value");
      label.textContent = opt.textContent;
      options.querySelectorAll(".option-item").forEach((o) => o.classList.remove("selected"));
      opt.classList.add("selected");
      wrapper.classList.remove("open");
      onSelect(val);
    });
  });

  document.addEventListener("click", () => {
    wrapper.classList.remove("open");
  });
}

function renderCatalog() {
  const filtered = COSTUME_DATA.filter((item) => {
    const matchAge = !appliedAge || item.age.toLowerCase() === appliedAge.toLowerCase();
    const matchCat = !appliedCategory || item.category.toLowerCase() === appliedCategory.toLowerCase();
    const matchSearch =
      !searchQuery ||
      item.name.toLowerCase().includes(searchQuery) ||
      item.category.toLowerCase().includes(searchQuery);
    return matchAge && matchCat && matchSearch;
  });

  const grid = document.getElementById("katalogGrid");
  const pagBar = document.getElementById("paginationBar");

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-result">
        <h3>Kostum tidak ditemukan</h3>
        <p>Coba ubah filter Umur / Kategori atau tekan tombol Reset.</p>
      </div>
    `;
    pagBar.innerHTML = "";
    return;
  }

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  if (currentPage > totalPages) currentPage = 1;
  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const pageItems = filtered.slice(start, start + ITEMS_PER_PAGE);

  grid.innerHTML = pageItems
    .map(
      (item) => `
      <a href="detail.html?id=${item.id}" class="kostum-card">
        <div class="kostum-img-slot">
          <img src="${item.image}" alt="${item.name}" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22><rect width=%22120%22 height=%22120%22 fill=%22%23FDF3EB%22/><text x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-size=%2211%22 fill=%22%23935656%22>${item.name}</text></svg>'">
        </div>
        <div class="kostum-body">
          <h3>${item.name}</h3>
          <div class="kostum-tags">
            <span class="tag-pill">${item.age}</span>
            <span class="tag-pill">${item.category}</span>
          </div>
          <div class="kostum-price">${formatRupiah(item.price)}/Hari</div>
        </div>
      </a>
    `
    )
    .join("");

  // Render Pagination
  let pagHtml = "";
  for (let i = 1; i <= totalPages; i++) {
    pagHtml += `<button type="button" class="page-btn ${i === currentPage ? "active" : ""}" onclick="goToPage(${i})">${i}</button>`;
  }
  if (totalPages > 1 && currentPage < totalPages) {
    pagHtml += `<button type="button" class="page-btn" onclick="goToPage(${currentPage + 1})">&rarr;</button>`;
  }
  pagBar.innerHTML = pagHtml;
}

function goToPage(p) {
  currentPage = p;
  renderCatalog();
  window.scrollTo({ top: 0, behavior: "smooth" });
}