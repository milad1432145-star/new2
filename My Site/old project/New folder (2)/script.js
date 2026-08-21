document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const menuDrawer = document.querySelector(".menu-drawer");
  const menuClose = document.querySelector(".menu-close");
  const menuOverlay = document.querySelector(".menu-overlay");

  const closeMenu = () => {
    menuDrawer.classList.remove("active");
    menuToggle.classList.add("fa-bars");
    menuToggle.classList.remove("fa-xmark");
    if (menuOverlay) menuOverlay.classList.remove("active");
    document.body.style.overflow = "";
  };

  const openMenu = () => {
    menuDrawer.classList.add("active");
    menuToggle.classList.remove("fa-bars");
    menuToggle.classList.add("fa-xmark");
    if (menuOverlay) menuOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
  };

  if (menuToggle && menuDrawer) {
    // Open / Close menu on toggle click
    menuToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      if (menuDrawer.classList.contains("active")) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close menu with the X button at the top of the drawer
    if (menuClose) {
      menuClose.addEventListener("click", (e) => {
        e.stopPropagation();
        closeMenu();
      });
    }

    // Close menu after clicking any link inside it (nav links + social links)
    menuDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        closeMenu();
      });
    });

    // Close menu when clicking the dark overlay behind it
    if (menuOverlay) {
      menuOverlay.addEventListener("click", () => {
        closeMenu();
      });
    }

    // Close menu when clicking anywhere outside of it
    document.addEventListener("click", (e) => {
      if (!menuToggle.contains(e.target) && !menuDrawer.contains(e.target)) {
        closeMenu();
      }
    });
  }
});

/* --- Loading Screen --- */
window.addEventListener("load", () => {
  const loaderOverlay = document.getElementById("loaderOverlay");

  // Small extra delay so the loading animation is visible for a moment
  // even on fast connections, then fade it out.
  setTimeout(() => {
    if (loaderOverlay) {
      loaderOverlay.classList.add("hide");
      document.body.classList.remove("is-loading");

      // Fully remove it from the DOM after the fade-out transition ends
      setTimeout(() => {
        loaderOverlay.remove();
      }, 600);
    }
  }, 2000);
});
