document.addEventListener("DOMContentLoaded", function () {
  /* =========================
     MENU MOBILE
  ========================= */
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      mainNav.classList.toggle("active");
    });

    const navLinks = mainNav.querySelectorAll("a");
    navLinks.forEach((link) => {
      link.addEventListener("click", function () {
        mainNav.classList.remove("active");
      });
    });
  }

  /* =========================
     FAQ
  ========================= */
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    if (!question) return;

    question.addEventListener("click", function () {
      const isActive = item.classList.contains("active");

      faqItems.forEach((faq) => faq.classList.remove("active"));

      if (!isActive) {
        item.classList.add("active");
      }
    });
  });

  /* =========================
     FORMULÁRIO WHATSAPP
  ========================= */
  const leadForm = document.getElementById("leadForm");

  if (leadForm) {
    leadForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const nome = document.getElementById("nome")?.value.trim() || "";
      const telefone = document.getElementById("telefone")?.value.trim() || "";
      const email = document.getElementById("email")?.value.trim() || "";
      const servico = document.getElementById("servico")?.value.trim() || "";
      const mensagem = document.getElementById("mensagem")?.value.trim() || "";

      const numeroWhatsApp = "5511999999999"; // TROQUE PELO SEU NÚMERO

      const texto = `Olá! Me chamo ${nome}.
WhatsApp: ${telefone}
E-mail: ${email}
Tipo de evento: ${servico}

Mensagem:
${mensagem}`;

      const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(texto)}`;
      window.open(url, "_blank");
    });
  }

  /* =========================
     BUSCA E FILTRO DO BLOG
  ========================= */
  const blogSearch = document.getElementById("blogSearch");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const blogCards = document.querySelectorAll(".blog-card");
  const noResults = document.getElementById("noResults");

  let currentFilter = "all";

  function filterBlogPosts() {
    if (!blogCards.length) return;

    const searchTerm = blogSearch ? blogSearch.value.toLowerCase().trim() : "";
    let visibleCount = 0;

    blogCards.forEach((card) => {
      const category = card.dataset.category || "";
      const text = card.textContent.toLowerCase();

      const matchesFilter = currentFilter === "all" || category === currentFilter;
      const matchesSearch = text.includes(searchTerm);

      if (matchesFilter && matchesSearch) {
        card.classList.remove("hidden");
        visibleCount++;
      } else {
        card.classList.add("hidden");
      }
    });

    if (noResults) {
      noResults.classList.toggle("hidden", visibleCount !== 0);
    }
  }

  if (blogSearch) {
    blogSearch.addEventListener("input", filterBlogPosts);
  }

  if (filterButtons.length) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", function () {
        filterButtons.forEach((btn) => btn.classList.remove("active"));
        this.classList.add("active");
        currentFilter = this.dataset.filter;
        filterBlogPosts();
      });
    });
  }

  filterBlogPosts();

  /* =========================
     LIGHTBOX PREMIUM
  ========================= */
  const galleryImages = document.querySelectorAll(".gallery-image");
  const lightbox = document.getElementById("lightbox");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxThumbs = document.getElementById("lightboxThumbs");
  const lightboxStage = document.getElementById("lightboxStage");

  let galleryArray = [];
  let currentImageIndex = 0;
  let touchStartX = 0;
  let touchEndX = 0;

  if (
    galleryImages.length &&
    lightbox &&
    lightboxImage &&
    lightboxThumbs &&
    lightboxCaption &&
    lightboxCounter
  ) {
    galleryArray = Array.from(galleryImages).map((img) => ({
      src: img.dataset.full || img.src,
      thumb: img.src,
      alt: img.alt || "Imagem da galeria"
    }));

    function buildThumbs() {
      lightboxThumbs.innerHTML = "";

      galleryArray.forEach((image, index) => {
        const thumbButton = document.createElement("button");
        thumbButton.className = "lightbox-thumb";
        thumbButton.setAttribute("type", "button");
        thumbButton.setAttribute("aria-label", `Abrir imagem ${index + 1}`);

        const thumbImage = document.createElement("img");
        thumbImage.src = image.thumb;
        thumbImage.alt = image.alt;

        thumbButton.appendChild(thumbImage);

        thumbButton.addEventListener("click", function () {
          goToImage(index);
        });

        lightboxThumbs.appendChild(thumbButton);
      });
    }

    function updateThumbs() {
      const thumbButtons = lightboxThumbs.querySelectorAll(".lightbox-thumb");
      thumbButtons.forEach((thumb, index) => {
        thumb.classList.toggle("active", index === currentImageIndex);
      });
    }

    function renderImage(index, animate = true) {
      const imageData = galleryArray[index];
      if (!imageData) return;

      if (animate) {
        lightboxImage.classList.add("is-changing");
      }

      setTimeout(() => {
        lightboxImage.src = imageData.src;
        lightboxImage.alt = imageData.alt;
        lightboxCaption.textContent = imageData.alt;
        lightboxCounter.textContent = `${index + 1} / ${galleryArray.length}`;
        updateThumbs();

        requestAnimationFrame(() => {
          lightboxImage.classList.remove("is-changing");
        });
      }, animate ? 120 : 0);
    }

    function openLightbox(index) {
      currentImageIndex = index;
      lightbox.classList.add("active");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      renderImage(currentImageIndex, false);
      updateThumbs();
    }

    function closeLightbox() {
      lightbox.classList.remove("active");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    function goToImage(index) {
      currentImageIndex = index;
      renderImage(currentImageIndex, true);
    }

    function showNextImage() {
      currentImageIndex = (currentImageIndex + 1) % galleryArray.length;
      renderImage(currentImageIndex, true);
    }

    function showPrevImage() {
      currentImageIndex = (currentImageIndex - 1 + galleryArray.length) % galleryArray.length;
      renderImage(currentImageIndex, true);
    }

    buildThumbs();

    galleryImages.forEach((image, index) => {
      image.addEventListener("click", function () {
        openLightbox(index);
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener("click", closeLightbox);
    }

    if (lightboxBackdrop) {
      lightboxBackdrop.addEventListener("click", closeLightbox);
    }

    if (lightboxNext) {
      lightboxNext.addEventListener("click", showNextImage);
    }

    if (lightboxPrev) {
      lightboxPrev.addEventListener("click", showPrevImage);
    }

    document.addEventListener("keydown", function (event) {
      if (!lightbox.classList.contains("active")) return;

      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") showNextImage();
      if (event.key === "ArrowLeft") showPrevImage();
    });

    if (lightboxStage) {
      lightboxStage.addEventListener(
        "touchstart",
        function (event) {
          touchStartX = event.changedTouches[0].screenX;
        },
        { passive: true }
      );

      lightboxStage.addEventListener(
        "touchend",
        function (event) {
          touchEndX = event.changedTouches[0].screenX;
          handleSwipe();
        },
        { passive: true }
      );
    }

    function handleSwipe() {
      const swipeDistance = touchEndX - touchStartX;

      if (Math.abs(swipeDistance) < 50) return;

      if (swipeDistance < 0) {
        showNextImage();
      } else {
        showPrevImage();
      }
    }
  }

  /* =========================
     LUCIDE ICONS
  ========================= */
  if (window.lucide) {
    window.lucide.createIcons();
  }
});

  /* =========================
     VOLTAR AO TOPO
  ========================= */
  const backToTopLinks = document.querySelectorAll('.back-to-top, a[href="#topo"], a[href="index.html#topo"]');

  backToTopLinks.forEach((link) => {
    link.addEventListener("click", function (event) {
      const href = this.getAttribute("href");

      if (href === "#topo" || href === "index.html#topo") {
        event.preventDefault();

        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });
      }
    });
  });