// ===================================
// MOBILE MENU FUNCTIONALITY
// ===================================
const mobileMenuToggle = document.getElementById("mobileMenuToggle");
const navMenu = document.getElementById("navMenu");
const navbar = document.getElementById("navbar");

if (mobileMenuToggle && navMenu) {
  mobileMenuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    mobileMenuToggle.classList.toggle("active");

    // Animate hamburger icon
    const spans = mobileMenuToggle.querySelectorAll("span");
    if (navMenu.classList.contains("active")) {
      spans[0].style.transform = "rotate(45deg) translateY(8px)";
      spans[1].style.opacity = "0";
      spans[2].style.transform = "rotate(-45deg) translateY(-8px)";
    } else {
      spans[0].style.transform = "none";
      spans[1].style.opacity = "1";
      spans[2].style.transform = "none";
    }
  });

  // Close menu when clicking on a link
  const navLinks = navMenu.querySelectorAll("a");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      mobileMenuToggle.classList.remove("active");

      const spans = mobileMenuToggle.querySelectorAll("span");
      spans[0].style.transform = "none";
      spans[1].style.opacity = "1";
      spans[2].style.transform = "none";
    });
  });
}

// ===================================
// NAVBAR SCROLL EFFECT
// ===================================
let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  // Add shadow on scroll
  if (currentScroll > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  lastScroll = currentScroll;
});

// ===================================
// TESTIMONIAL SLIDER
// ===================================
// Testimonial slider is handled inline in index.html for reliability

// ===================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ===================================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");

    // Only prevent default if it's not just "#"
    if (href !== "#" && href !== "") {
      e.preventDefault();
      const target = document.querySelector(href);

      if (target) {
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }
  });
});

// ===================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ===================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe cards and sections for fade-in animations
const animatedElements = document.querySelectorAll(
  ".welcome-card, .program-card, .testimonial-card"
);
animatedElements.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(30px)";
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(el);
});

// ===================================
// COUNTER ANIMATION FOR STATS
// ===================================
function animateCounter(element, target, duration = 2000) {
  const start = 0;
  const increment = target / (duration / 16); // 60fps
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 16);
}

// Animate stats when they come into view
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const statNumbers = entry.target.querySelectorAll(".stat-number");
        statNumbers.forEach((stat) => {
          const text = stat.textContent;
          const number = parseInt(text.replace(/\D/g, ""));
          if (number && !stat.classList.contains("animated")) {
            stat.classList.add("animated");
            stat.textContent = "0";
            animateCounter(stat, number);
            // Add back any non-numeric characters
            setTimeout(() => {
              stat.textContent = text;
            }, 2100);
          }
        });
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

const heroStats = document.querySelector(".hero-stats");
if (heroStats) {
  statsObserver.observe(heroStats);
}

// ===================================
// FORM VALIDATION (for apply.html)
// ===================================
function validateForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let isValid = true;
    const requiredFields = form.querySelectorAll("[required]");

    requiredFields.forEach((field) => {
      if (!field.value.trim()) {
        isValid = false;
        field.classList.add("error");

        // Remove error class on input
        field.addEventListener(
          "input",
          () => {
            field.classList.remove("error");
          },
          { once: true }
        );
      }
    });

    // Email validation
    const emailFields = form.querySelectorAll('input[type="email"]');
    emailFields.forEach((field) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (field.value && !emailRegex.test(field.value)) {
        isValid = false;
        field.classList.add("error");
      }
    });

    // Phone validation
    const phoneFields = form.querySelectorAll('input[type="tel"]');
    phoneFields.forEach((field) => {
      const phoneRegex = /^[\d\s\-\+\(\)]+$/;
      if (field.value && !phoneRegex.test(field.value)) {
        isValid = false;
        field.classList.add("error");
      }
    });

    if (isValid) {
      // Show success message
      showNotification(
        "Application submitted successfully! We'll contact you soon.",
        "success"
      );
      form.reset();
    } else {
      showNotification(
        "Please fill in all required fields correctly.",
        "error"
      );
    }
  });
}

// ===================================
// NOTIFICATION SYSTEM
// ===================================
function showNotification(message, type = "info") {
  // Remove existing notifications
  const existingNotification = document.querySelector(".notification");
  if (existingNotification) {
    existingNotification.remove();
  }

  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.textContent = message;

  // Add styles
  notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${
          type === "success"
            ? "#28A745"
            : type === "error"
            ? "#DC3545"
            : "#17A2B8"
        };
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        max-width: 400px;
        font-weight: 500;
    `;

  document.body.appendChild(notification);

  // Auto-remove after 5 seconds
  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease";
    setTimeout(() => notification.remove(), 300);
  }, 5000);
}

// Add notification animations to document
const style = document.createElement("style");
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    .error {
        border-color: #DC3545 !important;
        background-color: #FFF5F5 !important;
    }
`;
document.head.appendChild(style);

// ===================================
// INITIALIZE FORM VALIDATION
// ===================================
// This will work when apply.html is loaded
document.addEventListener("DOMContentLoaded", () => {
  validateForm("applicationForm");
  validateForm("contactForm");
});

// ===================================
// LAZY LOADING IMAGES
// ===================================
if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute("data-src");
        }
        imageObserver.unobserve(img);
      }
    });
  });

  const images = document.querySelectorAll("img[data-src]");
  images.forEach((img) => imageObserver.observe(img));
}

// ===================================
// ACTIVE NAV LINK HIGHLIGHTING
// ===================================
function setActiveNavLink() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll(".nav-menu a");

  navLinks.forEach((link) => {
    const linkPage = link.getAttribute("href");
    if (linkPage === currentPage) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

// Set active link on page load
setActiveNavLink();

// ===================================
// BACK TO TOP BUTTON
// ===================================
const backToTopButton = document.createElement("button");
backToTopButton.innerHTML = `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="18 15 12 9 6 15"></polyline>
    </svg>
`;
backToTopButton.className = "back-to-top";
backToTopButton.setAttribute("aria-label", "Back to top");
backToTopButton.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: var(--primary-purple, #6B4E9B);
    color: white;
    border: none;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    transition: all 0.3s ease;
    z-index: 999;
`;

document.body.appendChild(backToTopButton);

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    backToTopButton.style.display = "flex";
  } else {
    backToTopButton.style.display = "none";
  }
});

backToTopButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

backToTopButton.addEventListener("mouseenter", () => {
  backToTopButton.style.transform = "scale(1.1)";
  backToTopButton.style.background = "var(--primary-dark, #4A3270)";
});

backToTopButton.addEventListener("mouseleave", () => {
  backToTopButton.style.transform = "scale(1)";
  backToTopButton.style.background = "var(--primary-purple, #6B4E9B)";
});

// ===================================
// TABS FUNCTIONALITY (Admissions Page)
// ===================================
const tabButtons = document.querySelectorAll(".tab-btn");
tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Remove active class from all buttons and content
    tabButtons.forEach((btn) => btn.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach((content) => {
      content.classList.remove("active");
    });

    // Add active class to clicked button
    button.classList.add("active");

    // Show corresponding tab content
    const tabId = button.getAttribute("data-tab") + "-tab";
    document.getElementById(tabId)?.classList.add("active");
  });
});

// ===================================
// FAQ ACCORDION (Admissions Page)
// ===================================
const faqQuestions = document.querySelectorAll(".faq-question");
faqQuestions.forEach((question) => {
  question.addEventListener("click", () => {
    const faqItem = question.parentElement;
    const isActive = faqItem.classList.contains("active");

    // Close all FAQ items
    document.querySelectorAll(".faq-item").forEach((item) => {
      item.classList.remove("active");
    });

    // Toggle clicked item
    if (!isActive) {
      faqItem.classList.add("active");
    }
  });
});

// ===================================
// PROGRAM FILTER (Programs Page)
// ===================================
const finderButtons = document.querySelectorAll(".finder-btn");
finderButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Update active button
    finderButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    // Filter programs
    const filter = button.getAttribute("data-filter");
    const programCards = document.querySelectorAll("[data-category]");

    programCards.forEach((card) => {
      if (
        filter === "all" ||
        card.getAttribute("data-category").includes(filter)
      ) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// ===================================
// LOADING ANIMATION
// ===================================
window.addEventListener("load", () => {
  const loader = document.querySelector(".page-loader");
  if (loader) {
    setTimeout(() => {
      loader.style.opacity = "0";
      setTimeout(() => {
        loader.style.display = "none";
      }, 300);
    }, 500);
  }
});

// ===================================
// ACCESSIBILITY ENHANCEMENTS
// ===================================
// Skip to main content link
const skipLink = document.createElement("a");
skipLink.href = "#main-content";
skipLink.textContent = "Skip to main content";
skipLink.className = "skip-link";
skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 0;
    background: var(--primary-purple, #6B4E9B);
    color: white;
    padding: 8px 16px;
    text-decoration: none;
    z-index: 10001;
    transition: top 0.3s;
`;

skipLink.addEventListener("focus", () => {
  skipLink.style.top = "0";
});

skipLink.addEventListener("blur", () => {
  skipLink.style.top = "-40px";
});

document.body.insertBefore(skipLink, document.body.firstChild);

// Add main content ID if it doesn't exist
const mainContent =
  document.querySelector("main") || document.querySelector(".hero");
if (mainContent && !mainContent.id) {
  mainContent.id = "main-content";
}

// ===================================
// CONSOLE MESSAGE
// ===================================
console.log(
  "%c Kingdom Knowledge Global Bible Institute & Seminary ",
  "background: #6B4E9B; color: white; font-size: 16px; padding: 10px; border-radius: 5px;"
);
console.log(
  "%c Website developed with care and attention to accessibility, performance, and user experience. ",
  "color: #6B4E9B; font-size: 12px;"
);

// ===================================
// EXPORT FOR MODULE USAGE (Optional)
// ===================================
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    showNotification,
    validateForm,
    animateCounter,
  };
}
