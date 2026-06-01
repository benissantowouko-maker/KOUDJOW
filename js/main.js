(function () {
  "use strict";

  const WHATSAPP = "22890853180";

  /* Mobile menu */
  const menuToggle = document.querySelector(".menu-toggle");
  const navMobile = document.getElementById("nav-mobile");
  const navOverlay = document.getElementById("nav-overlay");

  function setMenuOpen(open) {
    if (!menuToggle || !navMobile) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    navMobile.classList.toggle("is-open", open);
    navMobile.setAttribute("aria-hidden", String(!open));
    if (navOverlay) {
      navOverlay.classList.toggle("is-open", open);
      navOverlay.setAttribute("aria-hidden", String(!open));
    }
    document.body.classList.toggle("menu-open", open);
    document.body.style.overflow = open ? "hidden" : "";
    menuToggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  }

  if (menuToggle && navMobile) {
    menuToggle.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });

    if (navOverlay) {
      navOverlay.addEventListener("click", () => setMenuOpen(false));
    }

    navMobile.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
      }
    });
  }

  /* Scroll to top */
  const scrollTop = document.querySelector(".scroll-top");
  if (scrollTop) {
    window.addEventListener("scroll", () => {
      scrollTop.classList.toggle("visible", window.scrollY > 400);
    });
    scrollTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* Product filters */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card");
  if (filterBtns.length && productCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const cat = btn.dataset.filter;
        productCards.forEach((card) => {
          const show = cat === "all" || card.dataset.category === cat;
          card.classList.toggle("hidden", !show);
        });
      });
    });
  }

  /* WhatsApp order */
  document.querySelectorAll("[data-whatsapp]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const product = el.dataset.whatsapp;
      const price = el.dataset.price || "";
      const msg = encodeURIComponent(
        `Bonjour Association Koudjow,\n\nJe souhaite commander :\n• ${product}${price ? `\n• Prix : ${price} CFA` : ""}\n\nMerci de me recontacter.`
      );
      window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, "_blank", "noopener");
    });
  });

  /* Gallery lightbox */
  const lightbox = document.querySelector(".lightbox");
  const lightboxImg = lightbox?.querySelector("img");
  const lightboxClose = lightbox?.querySelector(".lightbox-close");

  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      if (lightbox && lightboxImg && img) {
        lightboxImg.src = img.dataset.full || img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add("is-open");
        document.body.style.overflow = "hidden";
      }
    });
  });

  if (lightboxClose && lightbox) {
    const closeLightbox = () => {
      lightbox.classList.remove("is-open");
      if (!document.body.classList.contains("menu-open")) {
        document.body.style.overflow = "";
      }
    };
    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("is-open")) closeLightbox();
    });
  }

  /* Contact form → mailto */
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const hp = contactForm.querySelector(".hp-field");
      if (hp && hp.value) return;

      const nom = contactForm.nom?.value || "";
      const prenom = contactForm.prenom?.value || "";
      const email = contactForm.email?.value || "";
      const message = contactForm.message?.value || "";

      const subject = encodeURIComponent(`Contact site — ${prenom} ${nom}`);
      const body = encodeURIComponent(
        `Nom : ${prenom} ${nom}\nEmail : ${email}\n\nMessage :\n${message}`
      );
      window.location.href = `mailto:afiblande120@yahoo.fr?subject=${subject}&body=${body}`;
    });
  }

  /* Donation amounts */
  const donationBtns = document.querySelectorAll(".donation-amount");
  const customAmount = document.getElementById("custom-amount");
  let selectedAmount = "";

  donationBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      donationBtns.forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      selectedAmount = btn.dataset.amount;
      if (customAmount) customAmount.value = "";
    });
  });

  if (customAmount) {
    customAmount.addEventListener("input", () => {
      donationBtns.forEach((b) => b.classList.remove("selected"));
      selectedAmount = customAmount.value;
    });
  }

  const donateBtn = document.getElementById("donate-whatsapp");
  if (donateBtn) {
    donateBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const amount = selectedAmount || customAmount?.value || "";
      const msg = encodeURIComponent(
        `Bonjour Association Koudjow,\n\nJe souhaite faire un don${amount ? ` de ${amount} CFA` : ""} pour soutenir vos causes humanitaires.\n\nMerci de m'indiquer les modalités.`
      );
      window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, "_blank", "noopener");
    });
  }
})();
