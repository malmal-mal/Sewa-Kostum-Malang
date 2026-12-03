document.addEventListener("DOMContentLoaded", () => {
  initGlobalLayout("beranda");

  // 1. Render Rekomendasi Kostum (4 produk)
  const rekGrid = document.getElementById("rekomendasiGrid");
  const recommendedItems = COSTUME_DATA.filter((item) => item.recommended).slice(0, 4);
  rekGrid.innerHTML = recommendedItems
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

  // 2. Render Paling Sering Disewa Bulan Ini (4 produk)
  const popGrid = document.getElementById("popularGrid");
 const popularImages = [
  { id: 1, name: "Nurse", image: "img/nurse.png" },
  { id: 2, name: "Cleopatra", image: "img/cleopatra.png" },
  { id: 3, name: "Jerapah Onesie", image: "img/leopard.png" },
  { id: 4, name: "Kimono", image: "img/kimono.png" }
];

popGrid.innerHTML = popularImages
  .map(
    (item) => `
    <a href="detail.html?id=${item.id}" class="popular-card" title="${item.name}">
      <img src="${item.image}" alt="${item.name}">
    </a>
  `
  )
  .join("");
  // 3. Render FAQ Accordion Sesuai Ketentuan Lengkap
  const faqData = [
    {
      title: "LAMA SEWA",
      content: `
        <ul>
          <li>Lama sewa adalah <strong>24 jam</strong>.</li>
          <li><strong>Skema 1:</strong> Ambil H-1 dari jam 9 pagi hingga 4 sore dan kembali hari H max jam 4 (atau max jam 6 sore bisa request ke admin dahulu).</li>
          <li><strong>Skema 2:</strong> Jika acaranya sore / malam bisa ambil hari H start jam 9 pagi dan kembali besoknya H+1 max jam 4 sore.</li>
          <li>Jika waktu sewa melebihi skema diatas silahkan infokan admin.</li>
          <li>Untuk durasi sewa melebihi skema diatas akan dikenakan tambahan hari yaitu <strong>Rp 15.000 / baju / hari</strong>.</li>
          <li>Jika penyewa ingin membawa kostum ke luar kota akan dikenakan tambahan biaya hari.</li>
        </ul>
      `
    },
    {
      title: "SISTEM SEWA",
      content: `
        <ul>
          <li>Sistem sewa adalah isi form booking sebagai info penyewa dan tanda jadi / FIX Sewa. Lalu admin akan konfirmasi orderannya.</li>
          <li>Acara dilakukan di area Malang raya (Kota, Kab, Batu) atau diluar kota namun penyewa berasal dari Malang Raya dan bersedia menambah biaya hari apabila melebihi jam sewa (Detail silahkan konsultasikan). Untuk saat ini belum menerima pemesanan dari Luar Kota yang dilakukan dengan mengirim melalui ekspedisi. Jika customer bersedia utk ambil di store Malang dipersilahkan namun ada biaya tambahan luar kota &amp; deposit.</li>
          <li><strong>Booking FREE tidak wajib DP.</strong> Booking sebagai tanda jadi sewa di tanggal tersebut dan akan langsung di keep.</li>
          <li>Tidak ada deposit atau penahanan KTP, hanya foto yang dilampirkan pada form untuk jaminan (Kecuali acara dugem / club malam harus jaminan KTP).</li>
          <li>Konfirmasi tanggal pengambilan pada hari H atau H-1 acara.</li>
          <li>Baju dapat diambil di store atau diantar menggunakan ojol yang dipesan pribadi di alamat pickup store (Ongkir ditanggung penyewa). Atau bisa memilih layanan kurir kami yang akan diinfokan biayanya. Untuk pesanan di antar, pembayaran harus di Transfer dahulu.</li>
          <li>Pastikan anda mendapat nota cetak / nota yang dikirim di Aplikasi/Website sebagai bukti pembayaran yang sah.</li>
          <li>Jika penyewa tidak ada kabar maksimal di Hari H pengambilan maksimal pukul 4 sore, maka kostum otomatis dibatalkan dan dapat disewakan ke orang lain. Namun mohon info ya jika kostum dibatalkan agar kami bisa sewakan ke orang lain. Sewa TANPA DP jadi mohon bantuannya ya, jika cancel tinggal info saja tidak masalah ;).</li>
        </ul>
      `
    },
    {
      title: "KEBIJAKAN REFUND / CANCEL / TUKAR BAJU",
      content: `
        <ul>
          <li>Baju yang kotor, robek sedikit yang tidak menyebabkan kerusakan 25% (masih bisa diperbaiki) tidak dikenakan charge, silahkan infokan pada saat pengembalian.</li>
          <li>Barang atau aksesoris hilang baru dikenakan charge denda.</li>
          <li>Barang tertukar dengan penyewaan lain akan diinfokan untuk ditukarkan sebagaimana mestinya, penyewa harus meninggalkan jaminan hingga baju sewaan kembali.</li>
          <li>Pengembalian barang sesuai dengan keterangan yang ada di kertas pengembalian baju. Melebihi hari tersebut dan tidak ada konfirmasi akan dikenakan denda. Untuk high season pengembalian barang akan diinfokan admin.</li>
        </ul>
      `
    },
    {
      title: "KEBIJAKAN BIAYA TAMBAH HARI",
      content: `
        <ul>
          <li>Jika penyewa ingin memperpanjang sewa akan dikenakan tambahan biaya sebesar <strong>Rp 15.000 per baju</strong>. Harga yang sama akan berlaku jika baju dikembalikan melebihi hari yang ditulis di nota.</li>
          <li>Jika penyewa ingin memakai baju di luar kota maka otomatis akan dikenakan tambahan biaya hari agar masa sewa lebih panjang.</li>
          <li>Tambah hari diperbolehkan jika sudah dikonfirmasi admin, karena bisa jadi baju akan segera disewakan ke orang lain.</li>
        </ul>
      `
    },
    {
      title: "KEBIJAKAN HIGH SEASON",
      content: `
        <ul>
          <li>Ketika memasuki masa high season (biasanya tanggal merah atau event tahunan tertentu seperti agustusan, halloween, natal, imlek, tahun baru dll) chat akan sangat slow respon. Kami akan mendahulukan customer yang sudah fix isi form dan sudah kami konfirmasi.</li>
          <li>Booking order dapat ditutup sewaktu waktu jika stok kostum sudah menipis.</li>
        </ul>
      `
    }
  ];

  const faqListEl = document.getElementById("faqAccordionList");
  faqListEl.innerHTML = faqData
    .map(
      (item, index) => `
      <div class="faq-item" id="faq-${index}">
        <button type="button" class="faq-question" onclick="toggleFaq(${index})">
          <span>${item.title}</span>
          <svg class="faq-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
        <div class="faq-answer">${item.content}</div>
      </div>
    `
    )
    .join("");
});

function toggleFaq(idx) {
  const el = document.getElementById("faq-" + idx);
  if (el) {
    el.classList.toggle("open");
  }
}