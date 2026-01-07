// Animated Counters
function animateCountersWhenVisible() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const counters = document.querySelectorAll(".counter-number");
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const counter = entry.target;
        const target = +counter.getAttribute("data-target");
        const duration = 1400;
        const start = performance.now();

        function tick(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = easeOutCubic(progress);
          const value = Math.round(eased * target);
          counter.innerText = value.toLocaleString();
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        obs.unobserve(counter);
      });
    },
    { threshold: 0.2 }
  );
  counters.forEach((c) => observer.observe(c));
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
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

// Scroll-triggered animations
function scrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate");
      }
    });
  }, observerOptions);

  // Add animation classes to sections
  const sections = document.querySelectorAll("section");
  sections.forEach((section, index) => {
    if (index % 2 === 0) {
      section.classList.add("fade-in");
    } else {
      section.classList.add("slide-in-left");
    }
    observer.observe(section);
  });

  // Special animations for specific elements
  const counters = document.querySelectorAll(".counter");
  counters.forEach((counter) => {
    counter.classList.add("scale-in");
    observer.observe(counter);
  });

  const cards = document.querySelectorAll(
    ".cause-card, .story-card, .help-card, .team-member"
  );
  cards.forEach((card, index) => {
    if (index % 2 === 0) {
      card.classList.add("slide-in-left");
    } else {
      card.classList.add("slide-in-right");
    }
    observer.observe(card);
  });
}

// Parallax effect for hero (subtle)
function heroParallax() {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  window.addEventListener(
    "scroll",
    () => {
      const scrolled = window.pageYOffset;
      const offset = Math.min(scrolled * 0.12, 80);
      hero.style.transform = `translateY(${offset}px)`;
    },
    { passive: true }
  );
}

// Transparency chart rendering and grants CSV export
function renderTransparencyChart() {
  const canvas = document.getElementById("transparency-chart");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const data = [70, 20, 10];
  const labels = ["Program Services", "Administration", "Fundraising"];
  const colors = ["#0b6157", "#0f766e", "#ff7a59"];
  const total = data.reduce((a, b) => a + b, 0);
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const radius = Math.min(cx, cy) - 20;
  let start = -Math.PI / 2;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  data.forEach((val, i) => {
    const slice = (val / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, start, start + slice);
    ctx.closePath();
    ctx.fillStyle = colors[i];
    ctx.fill();
    start += slice;
  });
  // legend
  ctx.font = "14px sans-serif";
  labels.forEach((lbl, i) => {
    const x = 12;
    const y = 18 + i * 22;
    ctx.fillStyle = colors[i];
    ctx.fillRect(x, y - 12, 14, 12);
    ctx.fillStyle = "#003332";
    ctx.fillText(`${lbl} — ${data[i]}%`, x + 22, y - 2);
  });
}

function exportGrantsCSV() {
  const rows = [["Program", "Amount", "Location", "Date"]];
  document.querySelectorAll(".grants-table tbody tr").forEach((tr) => {
    const cells = Array.from(tr.querySelectorAll("td")).map((td) =>
      td.innerText.trim()
    );
    rows.push(cells);
  });
  const csv = rows
    .map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(","))
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "recent-grants.csv";
  document.body.appendChild(a);
  a.click();
  URL.revokeObjectURL(url);
  a.remove();
}

// Testimonials Carousel
function testimonialsCarousel() {
  const slides = document.querySelectorAll(".testimonial-slide");
  const indicators = document.querySelectorAll(".indicator");
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");
  let currentSlide = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
    });
    indicators.forEach((indicator, i) => {
      indicator.classList.toggle("active", i === index);
    });
    currentSlide = index;
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
  }

  nextBtn.addEventListener("click", nextSlide);
  prevBtn.addEventListener("click", prevSlide);

  indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => showSlide(index));
  });

  // Auto slide every 5 seconds
  setInterval(nextSlide, 5000);
}

// Donation widget interactions
function donationWidget() {
  // Modal multi-step donation flow
  const openButtons = document.querySelectorAll(
    '.donate-open, a[href="#donate"]'
  );
  const modal = document.getElementById("donation-modal");
  const modalForm = document.getElementById("donation-form");
  const steps = modalForm ? modalForm.querySelectorAll(".donation-step") : [];
  const progressFill = document.querySelector(".progress-fill");
  const progressStep = document.querySelector(".progress-step");

  function showModal() {
    if (!modal) return;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    updateProgress(1);
  }
  function closeModal() {
    if (!modal) return;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    // reset form
    modalForm && modalForm.reset();
    const selected = modal.querySelector(".amount-btn.selected");
    if (selected) selected.classList.remove("selected");
    modal.querySelectorAll("[hidden]").forEach((el) => (el.hidden = true));
    modal.querySelector('.donation-step[data-step="1"]').hidden = false;
    const success = modal.querySelector(".donation-success");
    if (success) success.hidden = true;
  }

  openButtons.forEach((btn) =>
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      showModal();
    })
  );
  modal &&
    modal
      .querySelectorAll(".modal-close, .modal-close-done")
      .forEach((b) => b.addEventListener("click", closeModal));

  // amount buttons
  modal &&
    modal.querySelectorAll(".amount-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        modal
          .querySelectorAll(".amount-btn")
          .forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        const custom = modal.querySelector(".custom-amount");
        if (custom) custom.value = "";
      });
    });

  // navigation
  modal &&
    modal.querySelectorAll(".modal-next").forEach((btn) => {
      btn.addEventListener("click", () => {
        const current = Array.from(steps).find((s) => !s.hidden);
        const idx = Number(current.getAttribute("data-step"));
        if (idx === 1) {
          // validation: amount selected or custom
          const selected = modal.querySelector(".amount-btn.selected");
          const custom = modal.querySelector(".custom-amount");
          const amount = selected
            ? selected.getAttribute("data-amount")
            : custom && custom.value;
          if (!amount || Number(amount) <= 0) {
            alert("Please choose or enter an amount.");
            return;
          }
        }
        goToStep(idx + 1);
      });
    });
  modal &&
    modal.querySelectorAll(".modal-back").forEach((btn) =>
      btn.addEventListener("click", () => {
        const current = Array.from(steps).find((s) => !s.hidden);
        const idx = Number(current.getAttribute("data-step"));
        goToStep(Math.max(1, idx - 1));
      })
    );

  function goToStep(step) {
    steps.forEach(
      (s) => (s.hidden = s.getAttribute("data-step") !== String(step))
    );
    updateProgress(step);
    // update summary
    if (step === 3) {
      const amt = modal.querySelector(".amount-btn.selected")
        ? "$" +
          modal
            .querySelector(".amount-btn.selected")
            .getAttribute("data-amount")
        : "$" + (modal.querySelector(".custom-amount").value || "0");
      modal.querySelector(".summary-amount").innerText = amt;
      modal.querySelector(".summary-name").innerText =
        modal.querySelector('input[name="name"]').value || "—";
      modal.querySelector(".summary-email").innerText =
        modal.querySelector('input[name="email"]').value || "—";
    }
  }

  function updateProgress(step) {
    const pct = Math.round(((step - 1) / (steps.length - 1)) * 100);
    if (progressFill) progressFill.style.width = pct + "%";
    if (progressStep) progressStep.textContent = String(step);
  }

  // submit
  modalForm &&
    modalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      // simulate async payment
      const panel = modal.querySelector(".modal-panel");
      modal
        .querySelectorAll(".donation-step")
        .forEach((s) => (s.hidden = true));
      const success = modal.querySelector(".donation-success");
      if (success) {
        success.hidden = false;
        updateProgress(3);
        // simple success animation
        success.querySelector(".success-illustration").animate(
          [
            { transform: "scale(.8)", opacity: 0 },
            { transform: "scale(1)", opacity: 1 },
          ],
          { duration: 450, easing: "cubic-bezier(.2,.9,.3,1)" }
        );
      }
      // here you would call real payment API
    });
}

// Initialize all functions when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  animateCountersWhenVisible();
  stickyNav();
  mobileNav();
  smoothScroll();
  scrollAnimations();
  heroParallax();
  testimonialsCarousel();
  donationWidget();
  // render transparency chart and wire grants CSV
  renderTransparencyChart();
  const dl = document.getElementById("download-grants");
  if (dl) dl.addEventListener("click", exportGrantsCSV);
});

// Story search and sharing
document.addEventListener("DOMContentLoaded", () => {
  const search = document.getElementById("stories-search");
  if (search) {
    search.addEventListener("input", () => {
      const q = search.value.toLowerCase();
      document.querySelectorAll(".story-card").forEach((card) => {
        const txt = card.innerText.toLowerCase();
        card.style.display = txt.includes(q) ? "" : "none";
      });
    });
  }
  const shareBtn = document.getElementById("share-site");
  if (shareBtn) {
    shareBtn.addEventListener("click", async () => {
      const shareData = {
        title: document.title,
        text: "Take a look at this charity",
        url: location.href,
      };
      if (navigator.share) {
        try {
          await navigator.share(shareData);
        } catch (e) {}
      } else {
        prompt("Copy link to share", location.href);
      }
    });
  }
});
