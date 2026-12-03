document.addEventListener("DOMContentLoaded", () => {
  initGlobalLayout("daftar");

  document.getElementById("daftarForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("regUsername").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value;

    const nameParts = username.split(" ");
    const firstName = nameParts[0] || username;
    const lastName = nameParts.slice(1).join(" ");

    const dotComRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.com$/i;
    if (!dotComRegex.test(email)) {
    return;
    }

    const users = JSON.parse(localStorage.getItem("skm_users") || "[]");
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      alert("Email ini sudah terdaftar. Silakan langsung masuk!");
      window.location.href = "masuk.html";
      return;
    }

    const newUser = {
      username,
      firstName,
      lastName,
      email,
      password,
      phone: "",
      address: "",
      avatar: ""
    };

    users.push(newUser);
    localStorage.setItem("skm_users", JSON.stringify(users));

    alert("Pendaftaran berhasil! Silakan masuk menggunakan email dan password kamu.");
    window.location.href = "masuk.html";
  });
});