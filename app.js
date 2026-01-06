// Animated Counters
function animateCounters() {
  const counters = document.querySelectorAll(".counter-number");
  counters.forEach((counter) => {
    const target = +counter.getAttribute("data-target");
    const increment = target / 200;
    let current = 0;

    const updateCounter = () => {
      current += increment;
      if (current < target) {
        counter.innerText = Math.ceil(current);
        setTimeout(updateCounter, 10);
      } else {
        counter.innerText = target.toLocaleString();
      }
    };
    updateCounter();
  });
}

// Sticky Navigation
function stickyNav() {
  const header = document.querySelector(".header");
  const heroHeight = document.querySelector(".hero").offsetHeight;

  window.addEventListener("scroll", () => {
    if (window.pageYOffset > heroHeight - 100) {
      header.classList.add("sticky");
    } else {
      header.classList.remove("sticky");
    }
  });
}

// Mobile Navigation Toggle
function mobileNav() {
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-menu");

  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    navToggle.classList.toggle("active");
  });
}

// Micro-interactions removed for minimal design

// Smooth scrolling for anchor links
function smoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute("href"));
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  });
}

// Donation widget interactions
function donationWidget() {
  const amountBtns = document.querySelectorAll(".amount-btn");
  const customAmount = document.querySelector(".custom-amount");
  const donateBtn = document.querySelector(".donate-btn");

  amountBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      amountBtns.forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      customAmount.value = "";
    });
  });

  customAmount.addEventListener("input", () => {
    amountBtns.forEach((btn) => btn.classList.remove("selected"));
  });

  donateBtn.addEventListener("click", () => {
    const selectedAmount = document.querySelector(".amount-btn.selected");
    const amount = selectedAmount
      ? selectedAmount.getAttribute("data-amount")
      : customAmount.value;
    alert(`Thank you for your donation of $${amount}!`);
  });
}

// Initialize all functions when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  animateCounters();
  stickyNav();
  mobileNav();
  smoothScroll();
  testimonialsCarousel();
  donationWidget();
});
