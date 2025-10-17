// Form Validation for Registrasi
document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector(".registrasi-form");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirm_password");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // Check password match
      if (password.value !== confirmPassword.value) {
        alert("Password dan konfirmasi password tidak cocok!");
        confirmPassword.focus();
        return;
      }

      // Check file upload
      const fileInput = document.getElementById("lampiran_ktp");
      if (fileInput.files.length === 0) {
        alert("Silahkan upload lampiran KTP!");
        fileInput.focus();
        return;
      }

      // If all validations pass
      alert("Registrasi berhasil! Akun Anda sedang diverifikasi.");
      form.reset();
    });
  }

  // File upload display
  const fileInput = document.getElementById("lampiran_ktp");
  const fileText = document.querySelector(".file-text");

  if (fileInput && fileText) {
    fileInput.addEventListener("change", function () {
      if (this.files.length > 0) {
        fileText.textContent = this.files[0].name;
      } else {
        fileText.textContent = "Choose File | No file chosen";
      }
    });
  }
});
