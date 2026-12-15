
// ====================================
// MOBILE NAVIGATION
// ====================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// ====================================
// REVENUE CHART
// ====================================

const revenueCanvas = document.getElementById("revenueChart");

new Chart(revenueCanvas, {
  type: "line",

  data: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [{
      label: "Revenue",
      data: [12000, 19000, 15000, 28000, 24000, 35000],
      borderColor: "#38bdf8",
      backgroundColor: "rgba(56,189,248,0.15)",
      fill: true,
      tension: 0.4,
      pointBackgroundColor: "#38bdf8"
    }]
  },

  options: {
    responsive: true,
    maintainAspectRatio: true,

    plugins: {
      legend: {
        labels: {
          color: "#ffffff"
        }
      }
    },

    scales: {
      x: {
        ticks: { color: "#a0aec0" },
        grid: { color: "#26354c" }
      },

      y: {
        ticks: { color: "#a0aec0" },
        grid: { color: "#26354c" }
      }
    }
  }
});

// ====================================
// SALES DISTRIBUTION CHART
// ====================================

const salesCanvas = document.getElementById("salesChart");

new Chart(salesCanvas, {
  type: "doughnut",

  data: {
    labels: [
      "Electronics",
      "Fashion",
      "Food",
      "Others"
    ],

    datasets: [{
      data: [40, 25, 20, 15],

      backgroundColor: [
        "#38bdf8",
        "#818cf8",
        "#34d399",
        "#fbbf24"
      ],

      borderWidth: 0
    }]
  },

  options: {
    responsive: true,

    plugins: {
      legend: {
        position: "bottom",

        labels: {
          color: "#ffffff",
          padding: 20
        }
      }
    }
  }
});

// ====================================
// CONTACT FORM
// ====================================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    document.getElementById("formStatus").textContent =
      "Please complete all required fields.";
    return;
  }

  const mailto = "mailto:YOUR_EMAIL@example.com"
    + "?subject=" + encodeURIComponent(subject || "Portfolio Contact")
    + "&body=" + encodeURIComponent(
      "Name: " + name +
      "\nEmail: " + email +
      "\n\nMessage:\n" + message
    );

  document.getElementById("formStatus").textContent =
    "Opening your email application...";

  window.location.href = mailto;
});

// ====================================
// AUTOMATIC COPYRIGHT YEAR
// ====================================

document.getElementById("year").textContent =
  new Date().getFullYear();
