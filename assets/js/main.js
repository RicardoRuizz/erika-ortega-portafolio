(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  initGallery(reduceMotion);
  initProfile(reduceMotion);
  initNewsFilters();
  initPortrait();
  initNavigation();
  initScrollAnimations();
  initExperienceFilters();
  initContact();
  document.getElementById("year").textContent = new Date().getFullYear();

  function initGallery(reduceMotion) {
    // ===== Datos del carrusel: edita este arreglo para cambiar los cartones =====
    const cartones = [
      { src: "./assets/img/carton-01.webp", alt: "Cartón político de Eryz" },
      { src: "./assets/img/carton-02.webp", alt: "Cartón político de Eryz" },
      { src: "./assets/img/carton-03.webp", alt: "Cartón político de Eryz" },
      { src: "./assets/img/carton-04.webp", alt: "Cartón político de Eryz" },
      { src: "./assets/img/carton-05.webp", alt: "Cartón político de Eryz" },
      { src: "./assets/img/carton-06.webp", alt: "Cartón político de Eryz" },
      { src: "./assets/img/carton-07.webp", alt: "Cartón político de Eryz" },
      { src: "./assets/img/carton-08.webp", alt: "Cartón político de Eryz" },
      { src: "./assets/img/carton-09.webp", alt: "Cartón político de Eryz" },
      { src: "./assets/img/carton-10.webp", alt: "Cartón político de Eryz" }
    ];

    // Muestra un bloque de respaldo si una imagen aún no existe
    function withFallback(img, fallbackEl, parent) {
      img.addEventListener("error", () => {
        img.classList.add("hide");
        parent.classList.add("show-fallback");
        fallbackEl.textContent = img.alt;
      });
    }

    // ===== Carrusel =====
    const track = document.getElementById("track");
    const dotsWrap = document.getElementById("dots");
    const counter = document.getElementById("counter");
    let index = 0;
    let autoTimer = null;

    cartones.forEach((c, i) => {
      const slide = document.createElement("button");
      slide.className = "slide";
      slide.type = "button";
      slide.setAttribute("aria-label", `Ver cartón ${i + 1} en grande`);
      slide.innerHTML = `<img src="${c.src}" alt="${c.alt}" loading="lazy"><div class="fallback"></div>`;
      const img = slide.querySelector("img");
      img.addEventListener("load", () => { if (i === index) syncTrackHeight(); });
      withFallback(img, slide.querySelector(".fallback"), slide);
      slide.addEventListener("click", () => openLightbox(i));
      track.appendChild(slide);

      const dot = document.createElement("button");
      dot.className = "dot-btn";
      dot.type = "button";
      dot.setAttribute("aria-label", `Ir al cartón ${i + 1}`);
      dot.addEventListener("click", () => goTo(i));
      dotsWrap.appendChild(dot);
    });

    const slides = [...track.children];
    const dots = [...dotsWrap.children];

    function goTo(i) {
      index = (i + cartones.length) % cartones.length;
      const s = slides[index];
      const offset = s.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
      track.scrollTo({
        left: offset - (track.clientWidth - s.offsetWidth) / 2,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
      });
      update();
    }

    function syncTrackHeight() {
      const s = slides[index];
      if (!s) return;
      const pad = parseFloat(getComputedStyle(track).paddingTop) + parseFloat(getComputedStyle(track).paddingBottom);
      track.style.height = (s.offsetHeight + pad) + "px";
    }
    window.addEventListener("resize", syncTrackHeight);

    function update() {
      syncTrackHeight();
      slides.forEach((s, i) => s.classList.toggle("current", i === index));
      dots.forEach((d, i) => d.setAttribute("aria-current", i === index ? "true" : "false"));
      counter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(cartones.length).padStart(2, "0")}`;
    }

    document.getElementById("prev").addEventListener("click", () => { goTo(index - 1); pauseAuto(); });
    document.getElementById("next").addEventListener("click", () => { goTo(index + 1); pauseAuto(); });

    // Teclado: flechas izquierda y derecha cuando el carrusel tiene el foco
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { goTo(index + 1); pauseAuto(); }
      if (e.key === "ArrowLeft") { goTo(index - 1); pauseAuto(); }
    });

    // Detecta el cartón visible al deslizar con el dedo o la rueda
    let scrollTimer;
    track.addEventListener("scroll", () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const trackRect = track.getBoundingClientRect();
        const center = trackRect.left + trackRect.width / 2;
        let best = 0, dist = Infinity;
        slides.forEach((s, i) => {
          const r = s.getBoundingClientRect();
          const d = Math.abs(r.left + r.width / 2 - center);
          if (d < dist) { dist = d; best = i; }
        });
        if (best !== index) { index = best; update(); }
      }, 80);
    }, { passive: true });

    // Autoplay suave: se detiene al interactuar o al pasar el cursor
    function startAuto() {
      if (reduceMotion) return;
      autoTimer = setInterval(() => goTo(index + 1), 6000);
    }
    function pauseAuto() { clearInterval(autoTimer); autoTimer = null; }
    const carousel = document.getElementById("carousel");
    carousel.addEventListener("mouseenter", pauseAuto);
    carousel.addEventListener("focusin", pauseAuto);
    carousel.addEventListener("touchstart", pauseAuto, { passive: true });

    update();
    startAuto();
    // ===== Lightbox =====
    const lb = document.getElementById("lightbox");
    const lbImg = document.getElementById("lbImg");
    const lbFallback = document.getElementById("lbFallback");
    let lastFocus = null;
    let lbIndex = 0;

    function showCarton(i) {
      lbIndex = (i + cartones.length) % cartones.length;
      const c = cartones[lbIndex];
      lbImg.src = c.src;
      lbImg.alt = c.alt;
      lbImg.style.display = "";
      lbFallback.style.display = "none";
      lbFallback.textContent = "";
      lbImg.onerror = () => { lbImg.style.display = "none"; lbFallback.style.display = "flex"; };
      const fig = lb.querySelector("figure");
      fig.style.animation = "none"; void fig.offsetWidth; fig.style.animation = "";
    }
    function openLightbox(i) {
      lastFocus = document.activeElement;
      showCarton(i);
      lb.classList.add("open");
      document.getElementById("closeLb").focus();
    }
    function closeLightbox() {
      lb.classList.remove("open");
      if (lastFocus) lastFocus.focus();
    }
    document.getElementById("closeLb").addEventListener("click", closeLightbox);
    lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showCarton(lbIndex + 1);
      if (e.key === "ArrowLeft") showCarton(lbIndex - 1);
    });
    document.getElementById("lbNext").addEventListener("click", () => showCarton(lbIndex + 1));
    document.getElementById("lbPrev").addEventListener("click", () => showCarton(lbIndex - 1));
    let touchX = null;
    lb.addEventListener("touchstart", (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      if (touchX === null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) showCarton(lbIndex + (dx < 0 ? 1 : -1));
      touchX = null;
    }, { passive: true });
  }

  function initProfile(reduceMotion) {
    // ===== Acordeón de perfil (solo escritorio): auto-avanza como paneles =====
    const bentoCards = [...document.querySelectorAll("#perfil .bento .card")];
    const bentoWide = window.matchMedia("(min-width: 901px)");
    let bentoIndex = 0, bentoTimer = null;
    function activateCard(i) {
      bentoIndex = i;
      bentoCards.forEach((c, j) => c.classList.toggle("panel-active", j === i));
    }
    function startBento() {
      if (!bentoWide.matches || reduceMotion || bentoTimer) return;
      bentoTimer = setInterval(() => activateCard((bentoIndex + 1) % bentoCards.length), 4000);
    }
    function pauseBento() { clearInterval(bentoTimer); bentoTimer = null; }
    bentoCards.forEach((c, i) => {
      c.tabIndex = 0;
      c.addEventListener("click", () => { activateCard(i); pauseBento(); });
      c.addEventListener("mouseenter", () => { if (bentoWide.matches) { activateCard(i); pauseBento(); } });
      c.addEventListener("focus", () => { if (bentoWide.matches) { activateCard(i); pauseBento(); } });
    });
    const bentoEl = document.querySelector("#perfil .bento");
    if (bentoEl) bentoEl.addEventListener("mouseleave", startBento);
    bentoWide.addEventListener("change", () => { pauseBento(); startBento(); });
    activateCard(0);
    startBento();
  }

  function initNewsFilters() {
    // ===== Filtros de notas OEM =====
    const notaBtns = [...document.querySelectorAll(".nota-filter")];
    const notaCards = [...document.querySelectorAll(".nota-card")];
    notaBtns.forEach(btn => btn.addEventListener("click", () => {
      notaBtns.forEach(b => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
      const f = btn.dataset.notaFilter;
      notaCards.forEach(c => { c.style.display = (f === "all" || c.dataset.cat === f) ? "" : "none"; });
    }));
  }

  function initPortrait() {
    // ===== Portrait fallback =====
    const portrait = document.getElementById("portrait");
    const portraitImg = document.getElementById("portraitImg");
    const showPortraitFallback = () => portrait.classList.add("show-fallback");
    portraitImg.addEventListener("error", showPortraitFallback);
    if (portraitImg.complete && portraitImg.naturalWidth === 0) showPortraitFallback();
  }

  function initNavigation() {
    // ===== Menú móvil =====
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.textContent = open ? "×" : "☰";
      menuToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    });
    navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    }));

    // ===== Progreso de lectura y sección activa =====
    const progress = document.getElementById("progress");
    const sectionLinks = [...document.querySelectorAll(".nav-links a[href^='#']")].filter(a => !a.classList.contains("btn-nav"));
    const sections = sectionLinks.map(a => document.querySelector(a.getAttribute("href")));
    const contactLink = document.querySelector(".btn-nav");
    const allLinks = [...sectionLinks, contactLink];
    const allSections = [...sections, document.getElementById("contacto")];

    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      let current = -1;
      allSections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < window.innerHeight * 0.4) current = i; });
      allLinks.forEach((a, i) => a.classList.toggle("active", i === current));
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initScrollAnimations() {
    // ===== Reveal al hacer scroll =====
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
          if (e.target.classList.contains("timeline")) e.target.classList.add("drawn");
        }
      });
    }, { threshold: 0.15 });
    document.querySelectorAll(".on-scroll").forEach((el) => io.observe(el));

    // Línea de tiempo que se dibuja al entrar
    const timeline = document.getElementById("timeline");
    timeline.classList.add("on-scroll");
    io.observe(timeline);
  }

  function initExperienceFilters() {
    // ===== Filtros de experiencia =====
    document.querySelectorAll(".filter").forEach((btn) => {
      btn.addEventListener("click", () => {
        const f = btn.dataset.filter;
        document.querySelectorAll(".filter").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        document.querySelectorAll(".job").forEach((job) => {
          const show = f === "all" || job.dataset.cat === f;
          job.classList.toggle("hidden", !show);
        });
      });
    });
  }

  function initContact() {
    // ===== Copiar correo =====
    const toast = document.getElementById("toast");
    let toastTimer;
    function showToast(msg) {
      toast.textContent = msg;
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
    }
    document.getElementById("copyEmail").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("eestradacopy@gmail.com");
        showToast("Correo copiado");
      } catch {
        showToast("No se pudo copiar. Escribe: eestradacopy@gmail.com");
      }
    });
  }
})();
