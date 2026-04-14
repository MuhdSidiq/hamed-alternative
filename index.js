const accordions = document.querySelectorAll(".accordion-title");

accordions.forEach((acc) => {
  acc.addEventListener("click", () => {
    // Close all other panels
    accordions.forEach((other) => {
      if (other !== acc) {
        other.classList.remove("active");
        const otherPanel = other.nextElementSibling;
        otherPanel.style.display = "none";
      }
    });

    // Toggle the clicked one
    acc.classList.toggle("active");
    const panel = acc.nextElementSibling;
    const isOpen = panel.style.display === "block";
    panel.style.display = isOpen ? "none" : "block";
  });
});

function toggleAccordion(header) {
  const content = header.nextElementSibling;
  const isActive = header.classList.contains("active");

  // Close all other active items
  document.querySelectorAll(".accordion-header.active").forEach((item) => {
    if (item !== header) {
      item.classList.remove("active");
      item.nextElementSibling.classList.remove("active");
    }
  });

  // Toggle the clicked item
  if (isActive) {
    header.classList.remove("active");
    content.classList.remove("active");
  } else {
    header.classList.add("active");
    content.classList.add("active");
  }
}

// Initialize the first item to be open on load, matching the design image
window.onload = function () {
  // The first item is already set to 'active' in the HTML, but this ensures JS functionality works immediately
  const firstHeader = document.querySelector(
    ".accordion-item:first-child .accordion-header"
  );
  const firstContent = document.querySelector(
    ".accordion-item:first-child .accordion-content"
  );
  if (firstHeader && firstContent) {
    firstHeader.classList.add("active");
    firstContent.classList.add("active");
  }
};

const coursesAcc = document.querySelectorAll(".courses-accordion-title");
let i;

for (i = 0; i < coursesAcc.length; i++) {
  coursesAcc[i].addEventListener("click", function () {
    // this.classList.toggle("active");
    let cpanel = this.nextElementSibling;
    if (cpanel.style.display === "block") {
      cpanel.style.display = "none";
      this.style.border = "1px solid rgba(0, 0, 0, 0.15)";
      this.style.borderRadius = "5px";
    } else {
      cpanel.style.display = "block";
      cpanel.style.borderLeft = "1px solid rgba(0, 0, 0, 0.15)";
      cpanel.style.borderRight = "1px solid rgba(0, 0, 0, 0.15)";
      // cpanel.style.display = "block";
      // cpanel.style.display = "block";
      this.style.borderBottom = "none";
      // this.style.borderLeft = "none";
      // this.style.borderRight = "none";
      this.style.borderRadius = "5px 5px 0px 0px";
    }
  });
}
const navLinks = document.querySelectorAll(".navlinks");
console.log("check");
const nav = document.querySelector(".nav");

function hamburger() {
  if (nav.style.background == "white") {
    console.log("if open");
    for (let i = 0; i < navLinks.length; i++) {
      // Setting these to "" removes the inline style completely
      navLinks[i].style.display = "";
      navLinks[i].style.position = "";
      navLinks[i].style.background = "";
      navLinks[i].style.top = "";
      navLinks[i].style.width = "";
    }
    nav.style.background = "";
    nav.style.padding = "";
    nav.style.height = "";
    nav.style.width = "";
    nav.style.position = "";
    nav.style.top = "";
    nav.style.left = "";
    document.querySelector(".green").style.marginTop = "";
  } else {
    console.log("check");
    for (let i = 0; i < navLinks.length; i++) {
      if (i == 0) {
        navLinks[i].style.top = "75px";
      } else if (i == 1) {
        navLinks[i].style.top = "100px";
      } else {
        navLinks[i].style.top = "125px";
      }
      console.log("check");
      navLinks[i].style.display = "block";
      navLinks[i].style.position = "absolute";
      navLinks[i].style.background = "white";
      // navLinks[i].style.top = "0";
    }
    nav.style.background = "white";
    nav.style.padding = "1rem 1rem";
    nav.style.height = "90vh";
    nav.style.width = "100%";
    nav.style.position = "absolute";
    nav.style.top = "70px";
    nav.style.left = "0";
    document.querySelector(".green").style.marginTop = "10rem";
  }
}

const mobileMenu = document.getElementById("mobile-menu");
const openBtn = document.getElementById("mobile-menu-open");
const closeBtn = document.getElementById("mobile-menu-close");
const backBtn = document.getElementById("mobile-back-btn");

const level1 = document.getElementById("menu-level-1");
const subMenus = ["menu-about", "menu-academics", "menu-admission"];

// Open Mobile Menu
openBtn.addEventListener("click", () => {
  mobileMenu.classList.remove("hidden");
  document.body.style.overflow = "hidden"; // Prevent scrolling bg
  resetMenu(); // Ensure we start at level 1
});

// Close Mobile Menu
closeBtn.addEventListener("click", () => {
  mobileMenu.classList.add("hidden");
  document.body.style.overflow = "";
});

// Drill Down Logic
function openSubMenu(menuId) {
  // Hide main menu
  level1.classList.add("hidden");
  // Show specific submenu
  document.getElementById(menuId).classList.remove("hidden");
  // Show back button
  backBtn.classList.remove("hidden");
}

// Back Button Logic
backBtn.addEventListener("click", () => {
  resetMenu();
});

// Helper to reset to main menu view
function resetMenu() {
  level1.classList.remove("hidden");
  backBtn.classList.add("hidden");

  // Hide all submenus
  subMenus.forEach((id) => {
    document.getElementById(id).classList.add("hidden");
  });
}

/* =========================================
   TAB SWITCHING LOGIC (AFNAS/HSK Page)
   ========================================= */
document.addEventListener("DOMContentLoaded", () => {
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");
  const afnasHeader = document.getElementById("afnas-header");

  if (tabButtons.length > 0) {
    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-tab");

        // 1. Handle AFNAS Header Visibility
        if (targetId === "hsk") {
          if (afnasHeader) afnasHeader.classList.add("hidden");
        } else {
          // If switching back to an AFNAS tab, show the header
          if (afnasHeader && afnasHeader.classList.contains("hidden")) {
            afnasHeader.classList.remove("hidden");
            // Optional: trigger fade animation on header re-entry
            afnasHeader.classList.add("animate-fade");
          }
        }

        // 2. Hide all tab contents
        tabContents.forEach((content) => {
          content.classList.add("hidden");
          content.classList.remove("block");
        });

        // 3. Reset all buttons to inactive state
        tabButtons.forEach((b) => {
          b.classList.remove(
            "active-tab",
            "bg-brand-lime",
            "text-brand-navy",
            "font-bold",
            "shadow-sm"
          );
          b.classList.add(
            "text-gray-500",
            "hover:bg-gray-50",
            "hover:text-brand-navy"
          );
        });

        // 4. Show the targeted content
        const targetContent = document.getElementById(targetId);
        if (targetContent) {
          targetContent.classList.remove("hidden");
          targetContent.classList.add("block");

          // Add fade-in effect to the content
          targetContent.classList.add("animate-fade");
        }

        // 5. Set the clicked button to active
        btn.classList.remove(
          "text-gray-500",
          "hover:bg-gray-50",
          "hover:text-brand-navy"
        );
        btn.classList.add(
          "active-tab",
          "bg-brand-lime",
          "text-brand-navy",
          "font-bold",
          "shadow-sm"
        );
      });
    });
  }
});

/* =========================================
   FEES PAGE TAB SWITCHING LOGIC (Updated)
   ========================================= */
document.addEventListener("DOMContentLoaded", () => {
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");

  if (tabButtons.length > 0) {
    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-tab");

        // 1. Hide all tab contents
        tabContents.forEach((content) => {
          content.classList.add("hidden");
          content.classList.remove("block");
        });

        // 2. Reset all buttons to inactive state (White background)
        tabButtons.forEach((b) => {
          // Remove active classes (Green)
          b.classList.remove(
            "active-tab",
            "bg-brand-lime",
            "text-brand-navy",
            "shadow-md"
          );
          // Add inactive classes (White)
          b.classList.add("text-gray-500", "bg-white", "hover:bg-gray-50");
        });

        // 3. Show the targeted content
        const targetContent = document.getElementById(targetId);
        if (targetContent) {
          targetContent.classList.remove("hidden");
          targetContent.classList.add("block");
          targetContent.classList.add("animate-fade");
        }

        // 4. Set the clicked button to active (Green background)
        btn.classList.remove("text-gray-500", "bg-white", "hover:bg-gray-50");
        btn.classList.add(
          "active-tab",
          "bg-brand-lime",
          "text-brand-navy",
          "shadow-md"
        );
      });
    });
  }
});

/* =========================================
   CONTACT FORM LOGIC (Resend Integration)
   ========================================= */
document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contact-form");
  const successToast = document.getElementById("success-toast");
  const submitBtn = document.getElementById("form-submit-btn");

  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      // 1. Get values
      const name = document.getElementById("contact-name").value;
      const phone = document.getElementById("contact-phone").value;
      const email = document.getElementById("contact-email").value;
      const message = document.getElementById("contact-message").value;

      // 2. Show loading state
      const originalBtnText = submitBtn.innerText;
      submitBtn.innerText = "Sending...";
      submitBtn.disabled = true;
      submitBtn.classList.add("opacity-75", "cursor-not-allowed");

      try {
        // 3. Send Data to Server
        const response = await fetch("/send-email", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name, phone, email, message }),
        });

        const result = await response.json();

        if (response.ok) {
          // 4. Success: Show toast and reset form
          successToast.classList.remove("hidden");
          contactForm.reset();

          setTimeout(() => {
            successToast.classList.add("hidden");
          }, 5000);
        } else {
          // 5. Error
          console.error(result);
          alert("Failed to send message. Please try again.");
        }
      } catch (error) {
        console.error("Network Error:", error);
        alert("An error occurred. Please check your connection.");
      } finally {
        // 6. Reset button state
        submitBtn.innerText = originalBtnText;
        submitBtn.disabled = false;
        submitBtn.classList.remove("opacity-75", "cursor-not-allowed");
      }
    });
  }
});
