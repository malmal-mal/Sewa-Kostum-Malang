document.addEventListener("DOMContentLoaded", () => {
  initGlobalLayout("masuk");

  document.getElementById("masukForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    const users = JSON.parse(localStorage.getItem("skm_users") || "[]");
    const matchedUser = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

    if (matchedUser) {
      if (matchedUser.password !== password) {
        alert("Password salah. Silakan periksa kembali.");
        return;
      }
      saveCurrentUser(matchedUser);
    } else {
      // Jika langsung login dengan email baru tanpa daftar sebelumnya, buatkan sesi otomatis agar mudah dites
      const fallbackName = email.split("@")[0];
      const autoUser = {
        username: fallbackName,
        firstName: fallbackName,
        lastName: "",
        email: email,
        password: password,
        phone: "",
        address: "",
        avatar: ""
      };
      saveCurrentUser(autoUser);
    }

    window.location.href = "beranda.html";
  });
});