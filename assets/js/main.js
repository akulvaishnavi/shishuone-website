/* ShishuOne Foundation School — Interactive UI Behavior */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const navToggle = document.querySelector("[data-nav-toggle]");
  const primaryNav = document.querySelector("[data-primary-nav]");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (e) => {
      if (
        primaryNav.classList.contains("open") &&
        !primaryNav.contains(e.target) &&
        !navToggle.contains(e.target)
      ) {
        primaryNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // 2. Active Navigation Link
  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentFile) {
      link.classList.add("active");
    }
  });

  // 3. Filterable Grids (Gallery & Blog)
  document.querySelectorAll("[data-filter-group]").forEach((group) => {
    const targetSelector = group.getAttribute("data-filter-group");
    const items = document.querySelectorAll(targetSelector);
    const buttons = group.querySelectorAll("[data-filter]");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        items.forEach((item) => {
          const cat = item.getAttribute("data-category") || "";
          const match = filter === "all" || cat.split(" ").includes(filter);
          item.classList.toggle("hidden", !match);
        });
      });
    });
  });

  // 4. Gallery Lightbox
  const lightbox = document.getElementById("gallery-lightbox");
  if (lightbox) {
    const lbImg = lightbox.querySelector("img");
    const lbCap = lightbox.querySelector(".lightbox-caption");

    document.querySelectorAll("[data-lightbox-item]").forEach((card) => {
      card.addEventListener("click", () => {
        const img = card.querySelector("img");
        const title = card.querySelector("h3")?.textContent || img?.alt || "";
        if (img && lbImg) {
          lbImg.src = img.src;
          lbImg.alt = img.alt;
          if (lbCap) lbCap.textContent = title;
          lightbox.classList.add("open");
          document.body.style.overflow = "hidden";
        }
      });
    });

    const closeLightbox = () => {
      lightbox.classList.remove("open");
      document.body.style.overflow = "";
    };

    lightbox.querySelector("[data-modal-close]")?.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
    });
  }

  // 5. Blog Article Reader Modal
  const articleModal = document.getElementById("blog-reader-modal");
  if (articleModal) {
    const readerTitle = articleModal.querySelector("[data-reader-title]");
    const readerMeta = articleModal.querySelector("[data-reader-meta]");
    const readerBody = articleModal.querySelector("[data-reader-body]");

    document.querySelectorAll("[data-read-article]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".blog-card");
        const template = card?.querySelector("template.article-full");
        if (!card || !template) return;

        if (readerTitle) readerTitle.textContent = card.querySelector("h3")?.textContent || "";
        if (readerMeta) readerMeta.textContent = card.querySelector(".blog-meta")?.textContent?.trim() || "";
        if (readerBody) {
          readerBody.innerHTML = "";
          readerBody.appendChild(template.content.cloneNode(true));
        }
        articleModal.classList.add("open");
        document.body.style.overflow = "hidden";
      });
    });

    const closeModal = () => {
      articleModal.classList.remove("open");
      document.body.style.overflow = "";
    };

    articleModal.querySelector("[data-modal-close]")?.addEventListener("click", closeModal);
    articleModal.addEventListener("click", (e) => {
      if (e.target === articleModal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && articleModal.classList.contains("open")) closeModal();
    });
  }

  // 6. Contact Enquiry Form & Beat-The-Tab Pledge Form
  document.querySelectorAll("[data-interactive-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const feedback = form.parentElement.querySelector("[data-form-feedback]");
      if (feedback) {
        feedback.classList.add("show");
      }
      if (form.dataset.interactiveForm === "pledge") {
        const countEl = document.getElementById("pledge-count");
        if (countEl) {
          const current = parseInt(countEl.textContent.replace(/,/g, ""), 10) || 2000;
          countEl.textContent = (current + 1).toLocaleString("en-IN");
        }
      }
      form.reset();
    });
  });
});
