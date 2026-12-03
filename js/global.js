// ==================== DATABASE PRODUK KOSTUM ====================
const COSTUME_DATA = [
  {
    id: "racoon",
    name: "Racoon",
    price: 50000,
    age: "Dewasa",
    category: "Onesie",
    sizeInfo: "All Size (Max BB 90kg TB 175cm)",
    image: "img/racoon.png",
    recommended: true,
    popular: false
  },
  {
    id: "stitch-blue",
    name: "Stitch Blue",
    price: 35000,
    age: "Dewasa",
    category: "Onesie",
    sizeInfo: "All Size (Max BB 85kg TB 175cm)",
    image: "img/stitch-blue.png",
    recommended: true,
    popular: false
  },
  {
    id: "pirates",
    name: "Pirates",
    price: 50000,
    age: "Dewasa",
    category: "Halloween",
    sizeInfo: "All Size (Fit M - XL)",
    image: "img/pirates.png",
    recommended: true,
    popular: false
  },
  {
    id: "son-goku",
    name: "Son Goku",
    price: 35000,
    age: "Anak",
    category: "Anime",
    sizeInfo: "Anak Usia 6 - 12 Tahun",
    image: "img/son-goku.png",
    recommended: true,
    popular: false
  },
  {
    id: "pelaut",
    name: "Pelaut",
    price: 50000,
    age: "Anak",
    category: "Profesi",
    sizeInfo: "Anak Usia 5 - 10 Tahun",
    image: "img/pelaut.png",
    recommended: true,
    popular: false
  },
  {
    id: "biarawati",
    name: "Biarawati",
    price: 50000,
    age: "Dewasa",
    category: "Halloween",
    sizeInfo: "All Size (Fit S - XL)",
    image: "img/biarawati.png",
    recommended: false,
    popular: false
  },
  {
    id: "supergirl",
    name: "Supergirl",
    price: 50000,
    age: "Anak",
    category: "Anime",
    sizeInfo: "Anak Usia 5 - 11 Tahun",
    image: "img/supergirl.png",
    recommended: false,
    popular: false
  },
  {
    id: "belalang",
    name: "Belalang",
    price: 50000,
    age: "Anak",
    category: "Onesie",
    sizeInfo: "Anak Usia 4 - 9 Tahun",
    image: "img/belalang.png",
    recommended: false,
    popular: false
  },
  {
    id: "santa-girl",
    name: "Santa girl",
    price: 50000,
    age: "Dewasa",
    category: "Halloween",
    sizeInfo: "All Size (Fit S - L)",
    image: "img/santa-girl.png",
    recommended: false,
    popular: false
  },
  {
    id: "penyihir",
    name: "Penyihir",
    price: 50000,
    age: "Dewasa",
    category: "Halloween",
    sizeInfo: "All Size (Fit S - XL)",
    image: "img/penyihir.png",
    recommended: false,
    popular: false
  },
  {
    id: "vampire",
    name: "Vampire",
    price: 50000,
    age: "Dewasa",
    category: "Halloween",
    sizeInfo: "All Size (Fit M - XL)",
    image: "img/vampire.png",
    recommended: false,
    popular: false
  },
  {
    id: "harley-quin",
    name: "Harley quin",
    price: 50000,
    age: "Dewasa",
    category: "Anime",
    sizeInfo: "All Size (Fit S - L)",
    image: "img/harley-quin.png",
    recommended: false,
    popular: false
  },
  {
    id: "kebaya-jawa",
    name: "Kebaya Jawa",
    price: 50000,
    age: "Dewasa",
    category: "Pakaian Adat",
    sizeInfo: "All Size (Fit S - XL)",
    image: "img/kebaya-jawa.png",
    recommended: false,
    popular: false
  },
  {
    id: "kaktus",
    name: "Kaktus",
    price: 50000,
    age: "Anak",
    category: "Onesie",
    sizeInfo: "Anak Usia 4 - 8 Tahun",
    image: "img/kaktus.png",
    recommended: false,
    popular: false
  },
  {
    id: "nurse",
    name: "Nurse",
    price: 50000,
    age: "Dewasa",
    category: "Profesi",
    sizeInfo: "All Size (Fit S - L)",
    image: "img/nurse.png",
    recommended: false,
    popular: true
  },
  {
    id: "cleopatra",
    name: "Cleopatra",
    price: 55000,
    age: "Dewasa",
    category: "Pakaian Adat",
    sizeInfo: "All Size (Fit S - XL)",
    image: "img/cleopatra.png",
    recommended: false,
    popular: true
  },
  {
    id: "leopard",
    name: "Leopard",
    price: 45000,
    age: "Dewasa",
    category: "Halloween",
    sizeInfo: "All Size (Max BB 85kg)",
    image: "img/leopard.png",
    recommended: false,
    popular: true
  },
  {
    id: "prince",
    name: "Prince",
    price: 35000,
    age: "Anak",
    category: "Profesi",
    sizeInfo: "Anak Usia 6 - 11 Tahun",
    image: "img/prince.png",
    recommended: false,
    popular: false
  },
  {
    id: "harry-potter",
    name: "Harry Potter",
    price: 35000,
    age: "Dewasa",
    category: "Halloween",
    sizeInfo: "All Size (Fit M - XL)",
    image: "img/harry-potter.png",
    recommended: false,
    popular: false
  }
];

// ==================== HELPER FORMAT RUPIAH ====================
function formatRupiah(angka) {
  return "Rp. " + Number(angka).toLocaleString("id-ID");
}

// ==================== MANAJEMEN AKUN & AUTENTIKASI ====================
function getCurrentUser() {
  const userJson = localStorage.getItem("skm_current_user");
  return userJson ? JSON.parse(userJson) : null;
}

function saveCurrentUser(userObj) {
  localStorage.setItem("skm_current_user", JSON.stringify(userObj));
  let users = JSON.parse(localStorage.getItem("skm_users") || "[]");
  const idx = users.findIndex(u => u.email === userObj.email);
  if (idx !== -1) {
    users[idx] = userObj;
  } else {
    users.push(userObj);
  }
  localStorage.setItem("skm_users", JSON.stringify(users));
}

function logoutUser() {
  localStorage.removeItem("skm_current_user");
  window.location.href = "beranda.html";
}

function requireAuth(redirectAfter = "") {
  const user = getCurrentUser();
  if (!user) {
    showAuthRequiredModal();
    return false;
  }
  return true;
}

function showAuthRequiredModal() {
  let modal = document.getElementById("globalAuthModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "globalAuthModal";
    modal.className = "auth-modal-overlay";
    modal.innerHTML = `
      <div class="auth-modal-card">
        <h3>Masuk Diperlukan</h3>
        <p>Untuk melihat profil, notifikasi, keranjang, atau melakukan pemesanan sewa kostum, silakan Masuk atau Daftar akun terlebih dahulu.</p>
        <div class="auth-modal-actions">
          <a href="masuk.html" class="btn-modal-primary">Masuk</a>
          <a href="daftar.html" class="btn-modal-secondary">Daftar</a>
          <button type="button" class="btn-modal-secondary" style="background:#eee;" onclick="closeAuthModal()">Tutup</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }
  modal.classList.add("show");
}

function closeAuthModal() {
  const modal = document.getElementById("globalAuthModal");
  if (modal) modal.classList.remove("show");
}

// ==================== MANAJEMEN KERANJANG ====================
function getCart() {
  const user = getCurrentUser();
  if (!user) return [];
  return JSON.parse(localStorage.getItem("skm_cart_" + user.email) || "[]");
}

function saveCart(cartItems) {
  const user = getCurrentUser();
  if (!user) return;
  localStorage.setItem("skm_cart_" + user.email, JSON.stringify(cartItems));
  updateNavbarBadges();
}

function addToCart(item) {
  if (!requireAuth()) return false;
  const cart = getCart();
  const existingIndex = cart.findIndex(
    c => c.id === item.id && c.dateRange === item.dateRange && c.duration === item.duration
  );
  if (existingIndex !== -1) {
    cart[existingIndex].qty += item.qty;
  } else {
    cart.push(item);
  }
  saveCart(cart);
  return true;
}

// ==================== MANAJEMEN NOTIFIKASI ====================
function getNotifications() {
  const user = getCurrentUser();
  if (!user) return [];
  const key = "skm_notif_" + user.email;
  let notifs = JSON.parse(localStorage.getItem(key) || "null");
  if (!notifs) {
    notifs = [
      {
        id: 1,
        title: "Pengingat Pengembalian",
        time: "15 menit lalu",
        text: "Kostum Onesie Dinosaurus Hijau (#SKM-88291) jatuh tempo besok jam 19:00.",
        actionText: "Lihat Detail",
        link: "riwayat.html",
        read: false
      },
      {
        id: 2,
        title: "Kostum Siap Diambil",
        time: "2 jam lalu",
        text: "Pesanan #SKM-88292 sudah siap diambil di toko (Lowokwaru).",
        actionText: "Petunjuk Arah",
        link: "beranda.html#lokasi-toko",
        read: false
      },
      {
        id: 3,
        title: "Pembayaran Diterima",
        time: "Kemarin",
        text: "Pembayaran untuk #SKM-88291 telah dikonfirmasi. Terima kasih!",
        actionText: "",
        link: "riwayat.html",
        read: true
      },
      {
        id: 4,
        title: "Promo Spesial!",
        time: "2 hari lalu",
        text: "Sewa kostum Halloween sekarang dan dapatkan diskon 15%!",
        actionText: "Lihat Promo",
        link: "katalog.html?kategori=Halloween",
        read: false
      }
    ];
    localStorage.setItem(key, JSON.stringify(notifs));
  }
  return notifs;
}

function markAllNotifsRead() {
  const user = getCurrentUser();
  if (!user) return;
  const notifs = getNotifications().map(n => ({ ...n, read: true }));
  localStorage.setItem("skm_notif_" + user.email, JSON.stringify(notifs));
  renderNotificationsDropdown();
  updateNavbarBadges();
}

// ==================== RENDER NAVBAR & FOOTER OTOMATIS ====================
function initGlobalLayout(activePage = "") {
  const user = getCurrentUser();
  const headerEl = document.getElementById("global-navbar");
  if (headerEl) {
    const rightSection = user
      ? `
        <button class="nav-icon-btn" id="btnNotifToggle" title="Notifikasi">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/></svg>
          <span class="badge-count" id="notifBadge" style="display:none;">0</span>
        </button>
        <a href="keranjang.html" class="nav-icon-btn" title="Keranjang Sewa">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1.003 1.003 0 0 0 20 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>
          <span class="badge-count" id="cartBadge" style="display:none;">0</span>
        </a>
        <button class="nav-icon-btn" id="btnProfileToggle" title="Profil Akun">
          <svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/></svg>
        </button>

        <!-- Dropdown Notifikasi -->
        <div class="notif-dropdown" id="notifDropdown">
          <div class="notif-header">
            <h4>Notifikasi</h4>
            <button type="button" onclick="markAllNotifsRead()">Tandai semua dibaca</button>
          </div>
          <div class="notif-list" id="notifListContainer"></div>
          <div class="notif-footer">
            <a href="riwayat.html">Lihat Riwayat Notifikasi</a>
          </div>
        </div>

        <!-- Dropdown Profil -->
        <div class="profile-dropdown" id="profileDropdown">
          <a href="profil.html" class="profile-drop-item ${activePage === 'profil' ? 'active-drop' : ''}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <span>Profil</span>
          </a>
          <a href="riwayat.html" class="profile-drop-item ${activePage === 'riwayat' ? 'active-drop' : ''}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            <span>Status &amp; Riwayat Penyewaan</span>
          </a>
          <button type="button" class="profile-drop-item" onclick="logoutUser()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            <span>Keluar</span>
          </button>
        </div>
      `
      : `
        <a href="masuk.html" class="btn-masuk-daftar">Masuk / Daftar</a>
      `;

    headerEl.innerHTML = `
      <a href="beranda.html" class="nav-logo">
        <img src="img/logo.png" alt="Sewa Kostum Malang" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
        <div class="logo-badge-fallback" style="display:none;">
          <span>SEWA KOSTUM<br>MALANG</span>
        </div>
      </a>
      <div class="nav-center">
        <nav class="nav-links">
          <a href="beranda.html" class="${activePage === 'beranda' ? 'active' : ''}">Beranda</a>
          <a href="katalog.html" class="${activePage === 'katalog' ? 'active' : ''}">Katalog</a>
        </nav>
        <form class="nav-search" id="globalSearchForm">
          <input type="text" id="globalSearchInput" placeholder="Cari kostum...">
          <button type="submit" aria-label="Cari">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </button>
        </form>
      </div>
      <div class="nav-right">
        ${rightSection}
      </div>
    `;

    // Event Pencarian Global
    const searchForm = document.getElementById("globalSearchForm");
    if (searchForm) {
      searchForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const q = document.getElementById("globalSearchInput").value.trim();
        window.location.href = `katalog.html?search=${encodeURIComponent(q)}`;
      });
    }

    // Event Dropdown Notifikasi & Profil
    if (user) {
      const btnNotif = document.getElementById("btnNotifToggle");
      const dropNotif = document.getElementById("notifDropdown");
      const btnProf = document.getElementById("btnProfileToggle");
      const dropProf = document.getElementById("profileDropdown");

      btnNotif.addEventListener("click", (e) => {
        e.stopPropagation();
        dropProf.classList.remove("show");
        dropNotif.classList.toggle("show");
        renderNotificationsDropdown();
      });

      btnProf.addEventListener("click", (e) => {
        e.stopPropagation();
        dropNotif.classList.remove("show");
        dropProf.classList.toggle("show");
      });

      document.addEventListener("click", () => {
        dropNotif.classList.remove("show");
        dropProf.classList.remove("show");
      });

      dropNotif.addEventListener("click", (e) => e.stopPropagation());
      dropProf.addEventListener("click", (e) => e.stopPropagation());

      updateNavbarBadges();
    }
  }

  // Render Footer Global
  const footerEl = document.getElementById("global-footer");
  if (footerEl) {
    footerEl.innerHTML = `
      <div class="footer-col">
        <h4>Instagram</h4>
        <ul>
          <li>@sewakostumhalloweenmalang</li>
          <li>@sewakostumprofesianak</li>
          <li>@sewabajuadatmalang</li>
          <li>@sewaonesie</li>
          <li>@sewakostumanakmalang</li>
          <li>@sewabajuadatanakmalang</li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Alamat</h4>
        <p>Perum Saxophone Land No.15,<br>Jatimulyo, Kec. Lowokwaru,<br>Kota Malang, Jawa Timur<br>65142</p>
      </div>
      <div class="footer-col">
        <h4>Jam Operasional</h4>
        <p>Jam 09.00–19.00<br>Senin–Sabtu</p>
      </div>
    `;
  }

  // Render Live Chat Admin (Kecuali di halaman Masuk & Daftar)
  if (activePage !== "masuk" && activePage !== "daftar") {
    initLiveChatWidget();
  }
}

function renderNotificationsDropdown() {
  const container = document.getElementById("notifListContainer");
  if (!container) return;
  const notifs = getNotifications();
  container.innerHTML = notifs
    .map(
      (n) => `
      <div class="notif-item ${n.read ? "read" : ""}">
        <div class="notif-icon">🔔</div>
        <div class="notif-content">
          <div class="notif-top">
            <strong>${n.title}</strong>
            <span>${n.time}</span>
          </div>
          <p>${n.text}</p>
          ${n.actionText ? `<a href="${n.link}" class="notif-action-btn">${n.actionText}</a>` : ""}
        </div>
      </div>
    `
    )
    .join("");
}

function updateNavbarBadges() {
  const user = getCurrentUser();
  if (!user) return;
  const cart = getCart();
  const notifs = getNotifications();
  const unreadNotifs = notifs.filter((n) => !n.read).length;

  const cartBadge = document.getElementById("cartBadge");
  const notifBadge = document.getElementById("notifBadge");

  if (cartBadge) {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    cartBadge.textContent = totalQty;
    cartBadge.style.display = totalQty > 0 ? "flex" : "none";
  }

  if (notifBadge) {
    notifBadge.textContent = unreadNotifs;
    notifBadge.style.display = unreadNotifs > 0 ? "flex" : "none";
  }
}

// ==================== LIVE CHAT ADMIN DI DALAM WEB ====================
function initLiveChatWidget() {
  const wrapper = document.createElement("div");
  wrapper.className = "chat-widget-wrapper";
  wrapper.innerHTML = `
    <div class="chat-box" id="adminChatBox">
      <div class="chat-box-header">
        <div>
          <h4>Admin Sewa Kostum Malang</h4>
          <span>● Online - Siap membantu</span>
        </div>
        <button type="button" class="chat-close-btn" id="closeChatBtn">&times;</button>
      </div>
      <div class="chat-messages" id="chatMessagesList"></div>
      <form class="chat-input-area" id="chatForm">
        <input type="text" id="chatInputText" placeholder="Tulis pesan ke admin..." required>
        <button type="submit">Kirim</button>
      </form>
    </div>
    <button type="button" class="chat-toggle-btn" id="toggleChatBtn">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
      <span>Chat dengan Admin</span>
    </button>
  `;
  document.body.appendChild(wrapper);

  const chatBox = document.getElementById("adminChatBox");
  const toggleBtn = document.getElementById("toggleChatBtn");
  const closeBtn = document.getElementById("closeChatBtn");
  const chatForm = document.getElementById("chatForm");
  const msgList = document.getElementById("chatMessagesList");

  let history = JSON.parse(localStorage.getItem("skm_admin_chat") || "null");
  if (!history) {
    history = [
      {
        sender: "admin",
        text: "Halo Kak! Selamat datang di Sewa Kostum Malang 👋 Ada kostum atau jadwal sewa yang ingin ditanyakan?"
      }
    ];
    localStorage.setItem("skm_admin_chat", JSON.stringify(history));
  }

  function renderChats() {
    msgList.innerHTML = history
      .map((m) => `<div class="chat-msg ${m.sender}">${m.text}</div>`)
      .join("");
    msgList.scrollTop = msgList.scrollHeight;
  }

  renderChats();

toggleBtn.addEventListener("click", () => {
  const currentUser = JSON.parse(localStorage.getItem("skm_user"));
  if (!currentUser) {
    alert("Silakan masuk (login) terlebih dahulu untuk menggunakan fitur Chat Admin.");
    window.location.href = "masuk.html";
    return;
  }

  chatBox.classList.toggle("open");
  renderChats();
});


  closeBtn.addEventListener("click", () => {
    chatBox.classList.remove("open");
  });

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("chatInputText");
    const text = input.value.trim();
    if (!text) return;

    history.push({ sender: "user", text });
    localStorage.setItem("skm_admin_chat", JSON.stringify(history));
    input.value = "";
    renderChats();

    setTimeout(() => {
      let reply = "Terima kasih Kak! Pesan sudah diterima Admin. Kami segera cek stok kostum dan jadwal tanggal sewa Kakak ya 😊";
      const lower = text.toLowerCase();
      if (lower.includes("harga") || lower.includes("biaya")) {
        reply = "Harga sewa mulai Rp 35.000 - Rp 60.000 per 24 jam Kak! Tambah hari Rp 15.000/baju/hari.";
      } else if (lower.includes("alamat") || lower.includes("lokasi") || lower.includes("toko")) {
        reply = "Store kami di Perum Saxophone Land No.15, Jatimulyo, Kec. Lowokwaru, Kota Malang (Buka Senin-Sabtu 09.00-19.00 WIB).";
      } else if (lower.includes("dp") || lower.includes("booking")) {
        reply = "Booking FREE tanpa wajib DP Kak! Cukup isi form booking & lampirkan foto identitas/jaminan sesuai ketentuan.";
      }
      history.push({ sender: "admin", text: reply });
      localStorage.setItem("skm_admin_chat", JSON.stringify(history));
      renderChats();
    }, 700);
  });
}

// Helper global untuk membuka chat dari tombol halaman lain (misal di halaman pembayaran)
function openAdminChat() {
  const chatBox = document.getElementById("adminChatBox");
  if (chatBox) chatBox.classList.add("open");
}