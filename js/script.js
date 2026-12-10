
document.addEventListener("DOMContentLoaded", () => {

  // =========================================
  // 1. GLOBAL SETTINGS
  // =========================================

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;


  // =========================================
  // 2. AUTOMATIC COPYRIGHT YEAR
  // =========================================

  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  // =========================================
  // 3. MOBILE NAVIGATION
  // =========================================

  const menuButton = document.querySelector(".menu-toggle");
  const mobileMenu = document.querySelector(".mobile-nav");

  function closeMobileMenu() {
    if (!menuButton || !mobileMenu) return;

    mobileMenu.classList.remove("open");

    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  }

  function toggleMobileMenu() {
    if (!menuButton || !mobileMenu) return;

    const isOpen =
      menuButton.getAttribute("aria-expanded") === "true";

    mobileMenu.classList.toggle("open", !isOpen);

    menuButton.setAttribute("aria-expanded", String(!isOpen));

    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Open navigation" : "Close navigation"
    );
  }

  if (menuButton && mobileMenu) {

    menuButton.addEventListener("click", toggleMobileMenu);

    mobileMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("click", event => {

      const clickedInside =
        menuButton.contains(event.target) ||
        mobileMenu.contains(event.target);

      if (!clickedInside) {
        closeMobileMenu();
      }

    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeMobileMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 600) {
        closeMobileMenu();
      }
    });

  }


  // =========================================
  // 4. ACTIVE NAVIGATION
  // =========================================

  const allNavLinks = [
    ...document.querySelectorAll(
      ".side-nav .nav-link, .mobile-nav a"
    )
  ];

  const sections = [
    ...document.querySelectorAll("main section[id]")
  ];

  function setActiveLink(sectionId) {

    allNavLinks.forEach(link => {

      const isActive =
        link.getAttribute("href") === `#${sectionId}`;

      link.classList.toggle("active", isActive);

    });

  }

  if ("IntersectionObserver" in window && sections.length) {

    const navigationObserver = new IntersectionObserver(entries => {

      const visibleSections = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visibleSections.length) {
        setActiveLink(visibleSections[0].target.id);
      }

    }, {
      root: null,
      rootMargin: "-20% 0px -65% 0px",
      threshold: [0, 0.1, 0.25, 0.5]
    });

    sections.forEach(section => {
      navigationObserver.observe(section);
    });

  }


  // =========================================
  // 5. SMOOTH INTERNAL NAVIGATION
  // =========================================

  document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      closeMobileMenu();

      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start"
      });

      if (target.id) {
        setActiveLink(target.id);
      }

    });

  });


  // =========================================
  // 6. SCROLL ANIMATION STYLES
  // =========================================

  const animationStyles = document.createElement("style");

  animationStyles.textContent = `

    /* General scroll reveal */

    .scroll-reveal {
      opacity: 0;
      transform: translateY(24px);

      transition:
        opacity 0.75s ease,
        transform 0.75s cubic-bezier(0.2, 0.7, 0.2, 1);

      transition-delay: var(--reveal-delay, 0ms);
    }

    .scroll-reveal.is-visible {
      opacity: 1;
      transform: translateY(0);
    }


    /* Timeline vertical branch */

    .timeline::before,
    .education-list::before {
      transform: scaleY(0);
      transform-origin: top;

      transition:
        transform 1.5s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .timeline.branch-visible::before,
    .education-list.branch-visible::before {
      transform: scaleY(1);
    }


    /* Timeline glowing top marker */

    .timeline-item::before,
    .education-item::before {
      opacity: 0;
      transform: scale(0.3);

      transition:
        opacity 0.5s ease,
        transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);

      transition-delay: var(--branch-delay, 0ms);
    }

    .timeline-item.branch-visible::before,
    .education-item.branch-visible::before {
      opacity: 1;
      transform: scale(1);

      box-shadow:
        0 0 0 2px #e5eaf2,
        0 0 10px rgba(49, 95, 197, 0.45);
    }


    /* Horizontal branch connectors */

    .timeline-item::after,
    .education-item::after {
      transform: scaleX(0);
      transform-origin: left;

      transition:
        transform 0.65s ease;

      transition-delay: var(--branch-delay, 0ms);
    }

    .timeline-item.branch-visible::after,
    .education-item.branch-visible::after {
      transform: scaleX(1);
    }


    /* Logo entrance */

    .timeline-logo,
    .education-logo {
      transition:
        transform 0.65s cubic-bezier(0.2, 0.8, 0.2, 1),
        box-shadow 0.3s ease;
    }

    .timeline-item.scroll-reveal:not(.is-visible) .timeline-logo,
    .education-item.scroll-reveal:not(.is-visible) .education-logo {
      transform: scale(0.8);
    }

    .timeline-item.is-visible .timeline-logo,
    .education-item.is-visible .education-logo {
      transform: scale(1);
    }


    /* Logo hover */

    .timeline-logo:hover,
    .education-logo:hover {
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
    }


    /* Project image animation */

    .project-image img {
      transition:
        transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
    }


    /* Wavy cursor canvas */

    #wavyCursorCanvas {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 9999;
      pointer-events: none;
    }


    /* Accessibility */

    @media (prefers-reduced-motion: reduce) {

      .scroll-reveal,
      .timeline::before,
      .education-list::before,
      .timeline-item::before,
      .education-item::before,
      .timeline-item::after,
      .education-item::after,
      .timeline-logo,
      .education-logo {
        opacity: 1 !important;
        transform: none !important;
        transition: none !important;
      }

    }

  `;

  document.head.appendChild(animationStyles);


  // =========================================
  // 7. SCROLL REVEAL ANIMATIONS
  // =========================================

  const revealElements = document.querySelectorAll([
    ".intro",
    ".section-heading",
    ".project-card",
    ".timeline-item",
    ".education-item",
    ".writing-item",
    ".site-footer"
  ].join(","));

  if (!prefersReducedMotion && "IntersectionObserver" in window) {

    revealElements.forEach(element => {

      element.classList.add("scroll-reveal");

      const parent = element.parentElement;

      const siblings = parent
        ? [...parent.children].filter(child =>
            child.matches(
              ".project-card, .timeline-item, .education-item"
            )
          )
        : [];

      const siblingIndex = siblings.indexOf(element);

      if (siblingIndex >= 0) {
        element.style.setProperty(
          "--reveal-delay",
          `${siblingIndex * 120}ms`
        );
      }

    });

    const revealObserver = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("is-visible");

          revealObserver.unobserve(entry.target);

        }

      });

    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -45px 0px"
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  } else {

    revealElements.forEach(element => {
      element.classList.add("is-visible");
    });

  }


  // =========================================
  // 8. ANIMATED EXPERIENCE & EDUCATION BRANCHES
  // =========================================

  const timelineContainers = document.querySelectorAll(
    ".timeline, .education-list"
  );

  const timelineItems = document.querySelectorAll(
    ".timeline-item, .education-item"
  );

  if (!prefersReducedMotion && "IntersectionObserver" in window) {

    const branchObserver = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("branch-visible");

          branchObserver.unobserve(entry.target);

        }

      });

    }, {
      threshold: 0.15,
      rootMargin: "0px 0px -35px 0px"
    });

    timelineContainers.forEach(container => {
      branchObserver.observe(container);
    });

    timelineItems.forEach((item, index) => {

      item.style.setProperty(
        "--branch-delay",
        `${index * 180}ms`
      );

      branchObserver.observe(item);

    });

  } else {

    timelineContainers.forEach(container => {
      container.classList.add("branch-visible");
    });

    timelineItems.forEach(item => {
      item.classList.add("branch-visible");
    });

  }


  // =========================================
  // 9. WAVY CURSOR
  // =========================================

  function initWavyCursor() {

    if (prefersReducedMotion) return;

    // Create canvas automatically if it doesn't exist
    let wavyCanvas = document.getElementById("wavyCursorCanvas");

    if (!wavyCanvas) {
      wavyCanvas = document.createElement("canvas");
      wavyCanvas.id = "wavyCursorCanvas";
      document.body.appendChild(wavyCanvas);
    }

    const wavyCtx = wavyCanvas.getContext("2d");

    if (!wavyCtx) return;

    const WAVY_CONFIG = {
      trailCount: 20,
      nodesPerLine: 50,
      friction: 0.5,
      dampening: 0.25,
      tension: 0.98,
      hueFrequency: 0.0015,
      hueOffset: 285,
      strokeAlpha: 0.22,
      lineWidth: 1.2
    };

    let wavyWidth = window.innerWidth;
    let wavyHeight = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let pointerWX = wavyWidth / 2;
    let pointerWY = wavyHeight / 2;

    let oscPhase = Math.random() * Math.PI * 2;
    let wavyLines = [];
    let wavyRafId = null;
    let wavyRunning = true;


    // Resize canvas

    function resizeWavyCanvas() {

      wavyWidth = window.innerWidth;
      wavyHeight = window.innerHeight;

      dpr = Math.min(window.devicePixelRatio || 1, 2);

      wavyCanvas.width = wavyWidth * dpr;
      wavyCanvas.height = wavyHeight * dpr;

      wavyCanvas.style.width = wavyWidth + "px";
      wavyCanvas.style.height = wavyHeight + "px";

      wavyCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    }


    // Wavy node

    function WavyNode(x, y) {
      this.x = x;
      this.y = y;
      this.vx = 0;
      this.vy = 0;
    }


    // Wavy line

    function WavyLine(springBase) {

      this.spring = springBase + (0.1 * Math.random() - 0.02);

      this.friction =
        WAVY_CONFIG.friction + (0.01 * Math.random() - 0.002);

      this.nodes = [];

      for (let i = 0; i < WAVY_CONFIG.nodesPerLine; i++) {
        this.nodes.push(new WavyNode(pointerWX, pointerWY));
      }

    }


    // Update line physics

    WavyLine.prototype.update = function() {

      let spring = this.spring;
      let node = this.nodes[0];

      node.vx += (pointerWX - node.x) * spring;
      node.vy += (pointerWY - node.y) * spring;

      for (let i = 0; i < this.nodes.length; i++) {

        node = this.nodes[i];

        if (i > 0) {

          const previous = this.nodes[i - 1];

          node.vx += (previous.x - node.x) * spring;
          node.vy += (previous.y - node.y) * spring;

          node.vx += previous.vx * WAVY_CONFIG.dampening;
          node.vy += previous.vy * WAVY_CONFIG.dampening;

        }

        node.vx *= this.friction;
        node.vy *= this.friction;

        node.x += node.vx;
        node.y += node.vy;

        spring *= WAVY_CONFIG.tension;

      }

    };


    // Draw curved line

    WavyLine.prototype.draw = function(hue, alpha) {

      if (this.nodes.length < 3) return;

      const nodes = this.nodes;

      wavyCtx.beginPath();
      wavyCtx.moveTo(nodes[0].x, nodes[0].y);

      for (let i = 1; i < nodes.length - 2; i++) {

        const current = nodes[i];
        const next = nodes[i + 1];

        wavyCtx.quadraticCurveTo(
          current.x,
          current.y,
          0.5 * (current.x + next.x),
          0.5 * (current.y + next.y)
        );

      }

      const lastIndex = nodes.length - 2;

      wavyCtx.quadraticCurveTo(
        nodes[lastIndex].x,
        nodes[lastIndex].y,
        nodes[lastIndex + 1].x,
        nodes[lastIndex + 1].y
      );

      wavyCtx.strokeStyle = `hsla(${hue}, 50%, 55%, ${alpha})`;
      wavyCtx.lineWidth = WAVY_CONFIG.lineWidth;

      wavyCtx.stroke();
      wavyCtx.closePath();

    };


    // Initialize lines

    function initWavyLines() {

      wavyLines = [];

      for (let i = 0; i < WAVY_CONFIG.trailCount; i++) {

        const spring =
          0.4 + (i / WAVY_CONFIG.trailCount) * 0.025;

        wavyLines.push(new WavyLine(spring));

      }

    }


    // Animation loop

    function wavyRender() {

      if (!wavyRunning) return;

      wavyCtx.globalCompositeOperation = "source-over";
      wavyCtx.clearRect(0, 0, wavyWidth, wavyHeight);

      wavyCtx.globalCompositeOperation = "lighter";

      oscPhase += WAVY_CONFIG.hueFrequency;

      const hue = Math.round(
        WAVY_CONFIG.hueOffset + Math.sin(oscPhase) * 70
      );

      const isDark =
        document.documentElement.getAttribute("data-theme") === "dark";

      const alpha = isDark ? 0.12 : WAVY_CONFIG.strokeAlpha;

      for (let i = 0; i < wavyLines.length; i++) {

        wavyLines[i].update();
        wavyLines[i].draw(hue, alpha);

      }

      wavyRafId = requestAnimationFrame(wavyRender);

    }


    // Pointer movement

    function handleWavyPointer(event) {

      if (
        event.clientX !== undefined &&
        event.clientY !== undefined
      ) {

        pointerWX = event.clientX;
        pointerWY = event.clientY;

      }

    }


    // Pause when browser tab is hidden

    function handleWavyVisibility() {

      if (document.hidden) {

        wavyRunning = false;

        if (wavyRafId) {
          cancelAnimationFrame(wavyRafId);
          wavyRafId = null;
        }

      } else if (!wavyRunning) {

        wavyRunning = true;

        initWavyLines();
        wavyRender();

      }

    }


    // Initialize

    resizeWavyCanvas();

    pointerWX = wavyWidth / 2;
    pointerWY = wavyHeight / 2;

    initWavyLines();

    window.addEventListener("resize", () => {

      resizeWavyCanvas();
      initWavyLines();

    }, { passive: true });

    window.addEventListener("mousemove", handleWavyPointer, {
      passive: true
    });

    window.addEventListener("pointermove", handleWavyPointer, {
      passive: true
    });

    document.addEventListener(
      "visibilitychange",
      handleWavyVisibility
    );

    wavyRender();

  }

  initWavyCursor();


  // =========================================
  // 10. IMAGE FALLBACK
  // =========================================

  document.querySelectorAll("img").forEach(image => {

    image.addEventListener("error", () => {

      image.style.display = "none";

      const container = image.closest(
        ".project-image, .timeline-logo, .education-logo"
      );

      if (container) {
        container.style.background = "#f5f5f5";
      }

    });

  });


  // =========================================
  // 11. CONSOLE MESSAGE
  // =========================================

  console.log(
    "%cWelcome to Sudeep Pandit's Portfolio!",
    "color: #315fc5; font-size: 14px; font-weight: bold;"
  );

});
