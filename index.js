document.addEventListener('DOMContentLoaded', () => {
    let slides = document.querySelectorAll('.slide');
    let current = 0;

    function changeSlide() {
      slides[current].classList.remove('active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('active');
    }

    setInterval(changeSlide, 5000); // Change every 5 seconds
});

const hamburger = document.querySelector(".hamburger");
  const navLinks = document.getElementById("navLinks");
  const navItems = navLinks.querySelectorAll("a");

  // Toggle on hamburger click
  function toggleMenu() {
    navLinks.classList.toggle("active");
  }

  // Close menu when clicking outside
  document.addEventListener("click", function (event) {
    if (
      navLinks.classList.contains("active") && 
      !navLinks.contains(event.target) && 
      !hamburger.contains(event.target)
    ) {
      navLinks.classList.remove("active");
    }
  });

  // Close menu when clicking on a nav link
  navItems.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });