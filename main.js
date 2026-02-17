document.addEventListener("DOMContentLoaded", () => {
  // Navigation Scroll Effect
  const nav = document.querySelector("nav");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      nav.classList.remove("py-6", "bg-white/90", "border-gray-100/50");
      nav.classList.add("py-4", "bg-white/95", "shadow-lg", "border-gray-100");
    } else {
      nav.classList.add("py-6", "bg-white/90", "border-gray-100/50");
      nav.classList.remove(
        "py-4",
        "bg-white/95",
        "shadow-lg",
        "border-gray-100",
      );
    }
  });

  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  // SVG Icons
  const menuIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-menu w-6 h-6"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`;
  const closeIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x w-6 h-6"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;

  function toggleMenu() {
    const isHidden = mobileMenu.classList.contains("hidden");

    if (isHidden) {
      // Open Menu
      mobileMenu.classList.remove("hidden");
      setTimeout(() => mobileMenu.classList.remove("translate-x-full"), 10);
      mobileMenuBtn.innerHTML = closeIcon;
    } else {
      // Close Menu
      mobileMenu.classList.add("translate-x-full");
      setTimeout(() => mobileMenu.classList.add("hidden"), 500);
      mobileMenuBtn.innerHTML = menuIcon;
    }
  }

  if (mobileMenuBtn && mobileMenu) {
    // Initial Render
    mobileMenuBtn.innerHTML = menuIcon;
    mobileMenuBtn.addEventListener("click", toggleMenu);
  }

  // Close menu when clicking a link
  if (mobileMenu) {
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        // Close Logic
        mobileMenu.classList.add("translate-x-full");
        setTimeout(() => mobileMenu.classList.add("hidden"), 500);
        mobileMenuBtn.innerHTML = menuIcon;
      });
    });
  }

  // Intersection Observer for Animations
  const observerOptions = {
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  }, observerOptions);

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
});
