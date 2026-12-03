document.addEventListener("DOMContentLoaded", () => {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = "masuk.html";
    return;
  }

  initGlobalLayout("profil");

  // Isi otomatis dari data akun yang didaftarkan / masuk
  const firstNameInput = document.getElementById("inputNamaDepan");
  const lastNameInput = document.getElementById("inputNamaBelakang");
  const emailInput = document.getElementById("inputEmail");
  const phoneInput = document.getElementById("inputNoTelp");
  const addressInput = document.getElementById("inputAlamat");
  const avatarPreview = document.getElementById("avatarPreview");

  firstNameInput.value = user.firstName || user.username || "";
  lastNameInput.value = user.lastName || "";
  emailInput.value = user.email || "";
  phoneInput.value = user.phone || "";
  addressInput.value = user.address || "";
  if (user.avatar) {
    avatarPreview.src = user.avatar;
  }

  updateHeaderNameDisplay();

  // Ganti Foto Profil
  document.getElementById("inputAvatarFile").addEventListener("change", function () {
    if (this.files && this.files[0]) {
      const reader = new FileReader();
      reader.onload = function (e) {
        avatarPreview.src = e.target.result;
        user.avatar = e.target.result;
        saveCurrentUser(user);
      };
      reader.readAsDataURL(this.files[0]);
    }
  });

  // Simpan Perubahan Profil
  document.getElementById("profilForm").addEventListener("submit", (e) => {
    e.preventDefault();
    user.firstName = firstNameInput.value.trim();
    user.lastName = lastNameInput.value.trim();
    user.username = `${user.firstName} ${user.lastName}`.trim();
    user.email = emailInput.value.trim();
    user.phone = phoneInput.value.trim();
    user.address = addressInput.value.trim();

    saveCurrentUser(user);
    updateHeaderNameDisplay();
    alert("Data profil berhasil diperbarui!");
  });
});

function updateHeaderNameDisplay() {
  const fn = document.getElementById("inputNamaDepan").value.trim();
  const ln = document.getElementById("inputNamaBelakang").value.trim();
  const combined = `${fn} ${ln}`.trim();
  document.getElementById("displayFullName").textContent = combined || "Nama Depan + Belakang";
}