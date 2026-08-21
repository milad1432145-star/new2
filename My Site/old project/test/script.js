document.addEventListener('DOMContentLoaded', () => {

  const menuToggle = document.querySelector('.menu-toggle');
  const menuItems = document.querySelector('.menu-items');

  if (menuToggle && menuItems) {

    // Open / Close menu on toggle click
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      menuItems.classList.toggle('active');
      menuToggle.classList.toggle('fa-bars');
      menuToggle.classList.toggle('fa-xmark');
    });

    // Close menu after clicking any link inside it
    menuItems.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuItems.classList.remove('active');
        menuToggle.classList.add('fa-bars');
        menuToggle.classList.remove('fa-xmark');
      });
    });

    // Close menu when clicking anywhere outside of it
    document.addEventListener('click', (e) => {
      if (!menuToggle.contains(e.target) && !menuItems.contains(e.target)) {
        menuItems.classList.remove('active');
        menuToggle.classList.add('fa-bars');
        menuToggle.classList.remove('fa-xmark');
      }
    });
  }

});
