// Navbar scroll effect
window.addEventListener("scroll", function () {
  const navbar = document.getElementById("navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Mobile menu toggle
document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.getElementById("hamburger");
  const navMenuCenter = document.getElementById("nav-menu-center");
  const navMenuRight = document.querySelector(".nav-menu-right");

  hamburger.addEventListener("click", function () {
    hamburger.classList.toggle("active");
    navMenuCenter.classList.toggle("active");
    navMenuRight.classList.toggle("active");
  });

  // Close mobile menu when clicking on a link
  const navLinks = document.querySelectorAll(".nav-link, .nav-btn");
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      hamburger.classList.remove("active");
      navMenuCenter.classList.remove("active");
      navMenuRight.classList.remove("active");
    });
  });
});

// Lightbox functionality (optional)
document.addEventListener("DOMContentLoaded", function () {
  const galleryItems = document.querySelectorAll(".gallery-item");

  galleryItems.forEach((item) => {
    item.addEventListener("click", function () {
      const imgSrc = this.querySelector("img").src;
      const title = this.querySelector("h3").textContent;
      const description = this.querySelector("p").textContent;

      // Create lightbox
      const lightbox = document.createElement("div");
      lightbox.className = "lightbox";
      lightbox.innerHTML = `
                <div class="lightbox-content">
                    <span class="close">&times;</span>
                    <img src="${imgSrc}" alt="${title}">
                    <div class="lightbox-info">
                        <h3>${title}</h3>
                        <p>${description}</p>
                    </div>
                </div>
            `;

      document.body.appendChild(lightbox);

      // Close lightbox
      lightbox.querySelector(".close").addEventListener("click", function () {
        document.body.removeChild(lightbox);
      });

      lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox) {
          document.body.removeChild(lightbox);
        }
      });
    });
  });
});

// Add this CSS for lightbox
const lightboxCSS = `
.lightbox {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.9);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10000;
    padding: 20px;
}

.lightbox-content {
    position: relative;
    max-width: 90%;
    max-height: 90%;
}

.lightbox-content img {
    max-width: 100%;
    max-height: 80vh;
    border-radius: 10px;
}

.lightbox-info {
    color: white;
    text-align: center;
    margin-top: 20px;
}

.close {
    position: absolute;
    top: -40px;
    right: 0;
    color: white;
    font-size: 2rem;
    cursor: pointer;
    background: rgba(0, 0, 0, 0.5);
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
}
`;

// Inject lightbox CSS
const style = document.createElement("style");
style.textContent = lightboxCSS;
document.head.appendChild(style);

// Navbar scroll effect
window.addEventListener("scroll", function () {
  const navbar = document.getElementById("navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Mobile menu toggle
document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.getElementById("hamburger");
  const navMenuCenter = document.getElementById("nav-menu-center");
  const navMenuRight = document.querySelector(".nav-menu-right");

  if (hamburger) {
    hamburger.addEventListener("click", function () {
      hamburger.classList.toggle("active");
      if (navMenuCenter) navMenuCenter.classList.toggle("active");
      if (navMenuRight) navMenuRight.classList.toggle("active");
    });

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll(".nav-link, .nav-btn");
    navLinks.forEach((link) => {
      link.addEventListener("click", function () {
        hamburger.classList.remove("active");
        if (navMenuCenter) navMenuCenter.classList.remove("active");
        if (navMenuRight) navMenuRight.classList.remove("active");
      });
    });
  }
});
