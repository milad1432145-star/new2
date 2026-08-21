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

/* --- Theme Switcher (Light / Dark) --- */
(() => {
  const THEME_KEY = "site-theme";
  const root = document.documentElement;

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
    document.querySelectorAll(".theme-option").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.themeChoice === theme);
    });
  };

  // The inline script in <head> already set data-theme before paint;
  // this just syncs the "active" state on the option buttons.
  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
  applyTheme(savedTheme);

  const switchers = document.querySelectorAll(".theme-switcher");

  switchers.forEach((switcher) => {
    const toggleBtn = switcher.querySelector(".theme-toggle-btn");
    if (!toggleBtn) return;

    // Clicking the main button toggles the options open/closed
    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const wasActive = switcher.classList.contains("active");

      switchers.forEach((s) => s.classList.remove("active"));

      if (!wasActive) {
        switcher.classList.add("active");
      }
    });

    // Clicking a light/dark option applies the theme and closes the menu
    switcher.querySelectorAll(".theme-option").forEach((option) => {
      option.addEventListener("click", (e) => {
        e.stopPropagation();
        const choice = option.dataset.themeChoice;
        applyTheme(choice);
        localStorage.setItem(THEME_KEY, choice);
        switcher.classList.remove("active");
      });
    });
  });

  // Clicking anywhere outside a switcher closes its open options
  document.addEventListener("click", (e) => {
    switchers.forEach((switcher) => {
      if (!switcher.contains(e.target)) {
        switcher.classList.remove("active");
      }
    });
  });
})();
