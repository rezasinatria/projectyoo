// Login Modal Functionality
document.addEventListener("DOMContentLoaded", function () {
  // Get modal elements
  const modal = document.getElementById("loginModal");
  const closeModal = document.querySelector(".close-modal");
  const closeBtn = document.querySelector(".close-btn");
  const loginForm = document.querySelector(".login-form");
  const forgotPassword = document.querySelector(".forgot-password");

  // Open modal when Sign Up button is clicked
  const signUpBtn = document.querySelector(".nav-btn-primary");
  if (signUpBtn) {
    signUpBtn.addEventListener("click", function (e) {
      e.preventDefault();
      openLoginModal();
    });
  }

  // Open modal function
  function openLoginModal() {
    if (modal) {
      modal.style.display = "flex";
      document.body.style.overflow = "hidden";
      setTimeout(() => {
        modal.classList.add("show");
        document.getElementById("loginUsername").focus();
      }, 10);
    }
  }

  // Close modal function
  function closeLoginModal() {
    if (modal) {
      modal.classList.remove("show");
      setTimeout(() => {
        modal.style.display = "none";
        document.body.style.overflow = "";
      }, 300);
    }
  }

  // Close modal events
  if (closeModal) {
    closeModal.addEventListener("click", closeLoginModal);
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", closeLoginModal);
  }

  // Close modal when clicking outside
  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) {
        closeLoginModal();
      }
    });
  }

  // Close modal with Escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal && modal.style.display === "flex") {
      closeLoginModal();
    }
  });

  // Form submission
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const username = document.getElementById("loginUsername").value;
      const password = document.getElementById("loginPassword").value;

      // Simple validation
      if (!username || !password) {
        alert("Silakan isi username dan password!");
        return;
      }

      // Here you would typically send login request to server
      console.log("Login attempt:", { username, password });

      // Simulate login process
      alert("Login berhasil! Selamat datang kembali.");
      closeLoginModal();
      loginForm.reset();
    });
  }

  // Forgot password handler
  if (forgotPassword) {
    forgotPassword.addEventListener("click", function (e) {
      e.preventDefault();
      const email = prompt("Masukkan email Anda untuk reset password:");
      if (email) {
        alert(`Link reset password telah dikirim ke: ${email}`);
      }
    });
  }
});
