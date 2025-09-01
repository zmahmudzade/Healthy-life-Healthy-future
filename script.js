document.addEventListener("DOMContentLoaded", function () {
  // Quote düyməsi
  const quoteBtn = document.querySelector(".start-quote");
  if (quoteBtn) {
    quoteBtn.addEventListener("click", () => {
      alert("Düyməyə klikləndi");
    });
  }

  // Qutular hover effekti
  const item = document.querySelector(".qutular");
  if (item) {
    item.addEventListener("mouseenter", () => {
      item.style.transform = "translateY(-5px)";
      item.style.transition = "transform 0.3s ease";
    });
  }

  // Solutions dropdown
  const solutionsBtn = document.getElementById("solutionsButton");
  const solutionsMenu = document.getElementById("solutionsMenu");

  if (solutionsBtn && solutionsMenu) {
    solutionsBtn.addEventListener("click", () => {
      solutionsMenu.style.display =
        solutionsMenu.style.display === "block" ? "none" : "block";
    });

    document.addEventListener("click", (e) => {
      if (
        !solutionsBtn.contains(e.target) &&
        !solutionsMenu.contains(e.target)
      ) {
        solutionsMenu.style.display = "none";
      }
    });
  }

  // Who we serve dropdown
  const serveBtn = document.getElementById("serveButton");
  const serveMenu = document.getElementById("serveMenu");

  if (serveBtn && serveMenu) {
    serveBtn.addEventListener("click", () => {
      serveMenu.style.display =
        serveMenu.style.display === "block" ? "none" : "block";
    });

    document.addEventListener("click", (e) => {
      if (!serveBtn.contains(e.target) && !serveMenu.contains(e.target)) {
        serveMenu.style.display = "none";
      }
    });
  }

  // Home düyməsi
  const homeBtn = document.getElementById("homeButton");
  if (homeBtn) {
    homeBtn.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Resource düyməsi
  const resourceBtn = document.getElementById("resourceButton");
  if (resourceBtn) {
    resourceBtn.addEventListener("click", () => {
      window.location.href = "resources.html";
    });
  }

  // About modal
  const aboutBtn = document.getElementById("aboutUsButton");
  const aboutModal = document.getElementById("aboutModal");
  const aboutClose = document.querySelector(".close");

  if (aboutBtn && aboutModal && aboutClose) {
    aboutBtn.addEventListener("click", () => {
      aboutModal.style.display = "block";
    });

    aboutClose.addEventListener("click", () => {
      aboutModal.style.display = "none";
    });

    window.addEventListener("click", (e) => {
      if (e.target === aboutModal) {
        aboutModal.style.display = "none";
      }
    });
  }

  // Contact modal
  const contactBtn = document.getElementById("contactUsButton");
  const contactModal = document.getElementById("contactUsModal");
  const contactClose = document.querySelector(".closeBtn");

  if (contactBtn && contactModal && contactClose) {
    contactBtn.addEventListener("click", () => {
      contactModal.style.display = "block";
    });

    contactClose.addEventListener("click", () => {
      contactModal.style.display = "none";
    });

    window.addEventListener("click", (e) => {
      if (e.target === contactModal) {
        contactModal.style.display = "none";
      }
    });
  }

  // Info modal (boxlar üçün)
  const infoModal = document.getElementById("infoModal");
  const modalContent = document.getElementById("modalContent");
  const infoClose = document.querySelector(".closeModal");

  function openModal(title, text) {
    modalContent.innerHTML = `<h3>${title}</h3><p>${text}</p>`;
    infoModal.style.display = "flex";
  }

  const boxes = document.querySelectorAll(".boxlar");
  boxes.forEach((box, index) => {
    box.addEventListener("click", () => {
      if (index === 0) {
        openModal(
          "Vehicle Insurance",
          "Whether you're on the road or the water, we're here to help you get the insurance you need."
        );
      } else if (index === 1) {
        openModal(
          "Home Insurance",
          "We can help with insurance for your home and belongings, whether you own or rent."
        );
      } else if (index === 2) {
        openModal(
          "Business Insurance",
          "Business insurance can be tricky. Finding the right protection doesn't have to be."
        );
      }
    });
  });

  if (infoClose) {
    infoClose.addEventListener("click", () => {
      infoModal.style.display = "none";
    });

    window.addEventListener("click", (e) => {
      if (e.target === infoModal) {
        infoModal.style.display = "none";
      }
    });
  }

  // Scroll ilə header-in hərəkəti
  const header = document.getElementById("mainHeader");
  let lastScroll = 0;

  if (header) {
    window.addEventListener("scroll", () => {
      const currentScroll = window.pageYOffset;

      if (currentScroll > lastScroll && currentScroll > 100) {
        header.style.top = "-80px";
      } else {
        header.style.top = "0";
      }

      lastScroll = currentScroll;
    });
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const appBtn = document.querySelector(".knopka");
  const appModal = document.getElementById("appModal");
  const closeAppBtn = document.querySelector(".closeAppModal");

  appBtn.addEventListener("click", () => {
    appModal.style.display = "block";
  });

  closeAppBtn.addEventListener("click", () => {
    appModal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === appModal) {
      appModal.style.display = "none";
    }
  });
});

const footer = document.querySelector(".enson");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      footer.classList.add("visible");
    }
  });
});
observer.observe(footer);
