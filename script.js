// Mobile Menu Toggle
document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn")
  const navMenu = document.getElementById("navMenu")

  mobileMenuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("active")

    // Toggle icon
    const icon = mobileMenuBtn.querySelector("i")
    if (navMenu.classList.contains("active")) {
      icon.classList.remove("fa-bars")
      icon.classList.add("fa-times")
    } else {
      icon.classList.remove("fa-times")
      icon.classList.add("fa-bars")
    }
  })

  // Close mobile menu when clicking on a link
  const navLinks = document.querySelectorAll(".nav-link")
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active")
      const icon = mobileMenuBtn.querySelector("i")
      icon.classList.remove("fa-times")
      icon.classList.add("fa-bars")
    })
  })
})

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      const headerHeight = document.querySelector(".header").offsetHeight
      const targetPosition = target.offsetTop - headerHeight

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      })
    }
  })
})

// Header background on scroll
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header")
  if (window.scrollY > 100) {
    header.style.background = "rgba(255, 255, 255, 0.98)"
    header.style.boxShadow = "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
  } else {
    header.style.background = "rgba(255, 255, 255, 0.95)"
    header.style.boxShadow = "none"
  }
})

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("fade-in-up")
    }
  })
}, observerOptions)

// Observe elements for animation
document.addEventListener("DOMContentLoaded", () => {
  const animateElements = document.querySelectorAll(".card, .course-card, .section-header")
  animateElements.forEach((el) => {
    observer.observe(el)
  })
})

// Button click handlers
document.addEventListener("DOMContentLoaded", () => {
  // Apply Now buttons
  const applyButtons = document.querySelectorAll('.btn:contains("Apply Now")')
  applyButtons.forEach((button) => {
    if (button.textContent.includes("Apply Now")) {
      button.addEventListener("click", () => {
        alert("Application form will open here. Contact: info@ismt.edu.np")
      })
    }
  })

  // Virtual Tour buttons
  const tourButtons = document.querySelectorAll(".btn")
  tourButtons.forEach((button) => {
    if (button.textContent.includes("Virtual Tour")) {
      button.addEventListener("click", () => {
        alert("Virtual tour will start here. Contact: +977-1-4112122 for more information.")
      })
    }
  })

  // Learn More buttons
  const learnMoreButtons = document.querySelectorAll(".btn")
  learnMoreButtons.forEach((button) => {
    if (button.textContent.includes("Learn More")) {
      button.addEventListener("click", () => {
        const courseCard = button.closest(".course-card")
        const courseTitle = courseCard.querySelector(".course-title").textContent
        alert(`More information about ${courseTitle} will be displayed here. Contact: info@ismt.edu.np`)
      })
    }
  })
})

// Form validation (if forms are added later)
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

// Utility function to show notifications
function showNotification(message, type = "info") {
  const notification = document.createElement("div")
  notification.className = `notification notification-${type}`
  notification.textContent = message

  // Style the notification
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === "success" ? "#10b981" : type === "error" ? "#ef4444" : "#2563eb"};
        color: white;
        border-radius: 8px;
        box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `

  document.body.appendChild(notification)

  // Animate in
  setTimeout(() => {
    notification.style.transform = "translateX(0)"
  }, 100)

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.transform = "translateX(100%)"
    setTimeout(() => {
      document.body.removeChild(notification)
    }, 300)
  }, 3000)
}

// Contact form handling (placeholder)
function handleContactForm(event) {
  event.preventDefault()
  showNotification("Thank you for your interest! We will contact you soon.", "success")
}

// Statistics counter animation
function animateCounters() {
  const counters = document.querySelectorAll(".stat-number")

  counters.forEach((counter) => {
    const target = counter.textContent
    const isNumber = !isNaN(target.replace("+", ""))

    if (isNumber) {
      const finalNumber = Number.parseInt(target.replace("+", ""))
      let current = 0
      const increment = finalNumber / 50

      const timer = setInterval(() => {
        current += increment
        if (current >= finalNumber) {
          counter.textContent = target
          clearInterval(timer)
        } else {
          counter.textContent = Math.floor(current) + (target.includes("+") ? "+" : "")
        }
      }, 50)
    }
  })
}

// Trigger counter animation when hero section is visible
const heroObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounters()
        heroObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.5 },
)

document.addEventListener("DOMContentLoaded", () => {
  const heroSection = document.querySelector(".hero")
  if (heroSection) {
    heroObserver.observe(heroSection)
  }
})
