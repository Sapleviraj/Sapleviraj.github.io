// Portfolio site interactions
// - Swipeable section navigation (keyboard arrows + touch swipe)
// - Project carousel on home page
// - Hero canvas generative sketch
// - Contact form feedback
// - Active nav highlighting

document.addEventListener("DOMContentLoaded", () => {
  initSwipeNavigation();
  initProjectCarousel();
  initHeroCanvas();
  initContactForm();
  highlightActiveNav();
});

// --- Swipeable section navigation ---
function initSwipeNavigation() {
  const pages = [
    { name: "Home", file: "index.html", section: "home" },
    { name: "Work", file: "work.html", section: "work" },
    { name: "About", file: "about.html", section: "about" },
    { name: "Contact", file: "contact.html", section: "contact" },
  ];

  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  const currentIndex = pages.findIndex((p) => p.file === currentFile);
  if (currentIndex === -1) return;

  const goTo = (index) => {
    if (index < 0 || index >= pages.length) return;
    window.location.href = pages[index].file;
  };

  // Keyboard arrows
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      goTo(currentIndex + 1);
    } else if (e.key === "ArrowLeft") {
      goTo(currentIndex - 1);
    }
  });

  // Touch swipe
  let startX = 0;
  let startY = 0;

  document.addEventListener(
    "touchstart",
    (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    },
    { passive: true }
  );

  document.addEventListener(
    "touchend",
    (e) => {
      if (!startX || !startY) return;
      const endX = e.changedTouches[0].clientX;
      const endY = e.changedTouches[0].clientY;
      const diffX = endX - startX;
      const diffY = endY - startY;

      // Only trigger if horizontal swipe is dominant
      if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 60) {
        fadeHint();
        if (diffX > 0) {
          goTo(currentIndex - 1); // swipe right → previous
        } else {
          goTo(currentIndex + 1); // swipe left → next
        }
      }

      startX = 0;
      startY = 0;
    },
    { passive: true }
  );
}

// --- Project Carousel (Home page) - Centered Cover Flow ---
function initProjectCarousel() {
  const track = document.getElementById("carouselTrack");
  const prevBtn = document.getElementById("carouselPrev");
  const nextBtn = document.getElementById("carouselNext");
  const dotsContainer = document.getElementById("carouselDots");

  if (!track) return;

  const tiles = Array.from(track.querySelectorAll(".project-tile"));
  const tileCount = tiles.length;
  let currentIndex = 0;
  let isAnimating = false;

  // Create dots
  if (dotsContainer) {
    dotsContainer.innerHTML = "";
    for (let i = 0; i < tileCount; i++) {
      const dot = document.createElement("button");
      dot.className = "carousel-dot" + (i === 0 ? " active" : "");
      dot.setAttribute("aria-label", `Go to project ${i + 1}`);
      dot.addEventListener("click", () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }
  }

  const dots = dotsContainer ? dotsContainer.querySelectorAll(".carousel-dot") : [];

  function updateDots() {
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });
  }

  function updateTilePositions() {
    tiles.forEach((tile, i) => {
      let pos = i - currentIndex;

      // Wrap around for circular behavior
      if (pos > Math.floor(tileCount / 2)) {
        pos -= tileCount;
      } else if (pos < -Math.floor(tileCount / 2)) {
        pos += tileCount;
      }

      tile.dataset.pos = pos;

      // Manage pointer events
      if (pos === 0) {
        tile.style.pointerEvents = "auto";
      } else if (Math.abs(pos) <= 2) {
        tile.style.pointerEvents = "auto";
      } else {
        tile.style.pointerEvents = "none";
      }
    });
  }

  function goToSlide(index, direction = "auto") {
    if (isAnimating) return;

    // Handle circular wrapping
    if (index < 0) index = tileCount - 1;
    if (index >= tileCount) index = 0;

    // Determine shortest direction for circular carousel
    if (direction === "auto") {
      const forwardDist = (index - currentIndex + tileCount) % tileCount;
      const backwardDist = (currentIndex - index + tileCount) % tileCount;

      // If we're at edges and going the "long way" around, allow it for circular feel
      // But prefer shorter distance
    }

    currentIndex = index;
    isAnimating = true;

    updateTilePositions();
    updateDots();
    updateButtons();

    // Re-enable interaction after animation
    setTimeout(() => {
      isAnimating = false;
    }, 800);
  }

  function updateButtons() {
    // In circular carousel, buttons are never disabled
    // But we can add visual feedback
    if (prevBtn) prevBtn.disabled = false;
    if (nextBtn) nextBtn.disabled = false;
  }

  // Button handlers - circular navigation
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      const nextIndex = (currentIndex - 1 + tileCount) % tileCount;
      goToSlide(nextIndex, "prev");
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const nextIndex = (currentIndex + 1) % tileCount;
      goToSlide(nextIndex, "next");
    });
  }

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const nextIndex = (currentIndex + 1) % tileCount;
      goToSlide(nextIndex, "next");
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const nextIndex = (currentIndex - 1 + tileCount) % tileCount;
      goToSlide(nextIndex, "prev");
    }
  });

  // Touch swipe on carousel viewport
  let startX = 0;
  let startY = 0;

  const viewport = track.closest(".carousel-viewport") || track.parentElement;

  viewport.addEventListener(
    "touchstart",
    (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    },
    { passive: true }
  );

  viewport.addEventListener(
    "touchend",
    (e) => {
      if (!startX || !startY) return;
      const endX = e.changedTouches[0].clientX;
      const endY = e.changedTouches[0].clientY;
      const diffX = endX - startX;
      const diffY = endY - startY;

      if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 40) {
        if (diffX > 0) {
          // Swipe right -> previous
          const nextIndex = (currentIndex - 1 + tileCount) % tileCount;
          goToSlide(nextIndex, "prev");
        } else {
          // Swipe left -> next
          const nextIndex = (currentIndex + 1) % tileCount;
          goToSlide(nextIndex, "next");
        }
      }

      startX = 0;
      startY = 0;
    },
    { passive: true }
  );

  // Click on neighbor tiles to navigate
  tiles.forEach((tile, i) => {
    tile.addEventListener("click", (e) => {
      // Don't navigate if clicking on a link inside
      if (e.target.closest("a")) return;

      const pos = parseInt(tile.dataset.pos, 10);
      if (pos === 1 || pos === -1) {
        // Click on immediate neighbor -> go to that tile
        goToSlide(i);
      } else if (pos === 2 || pos === -2) {
        // Click on second neighbor -> go one step toward it
        if (pos > 0) {
          goToSlide((currentIndex + 1) % tileCount);
        } else {
          goToSlide((currentIndex - 1 + tileCount) % tileCount);
        }
      }
    });
  });

  // Initial state
  updateTilePositions();
  updateButtons();
}

// --- Hero canvas: subtle generative line field ---
function initHeroCanvas() {
  const canvas = document.getElementById("heroCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let width, height;
  let particles = [];

  function resize() {
    width = canvas.parentElement.clientWidth || window.innerWidth;
    height = canvas.parentElement.clientHeight || 400;
    canvas.width = width;
    canvas.height = height;
    initParticles();
  }

  function initParticles() {
    particles = [];
    const count = Math.floor((width * height) / 12000);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1,
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    ctx.strokeStyle = "rgba(10, 10, 10, 0.06)";
    ctx.lineWidth = 0.5;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(10, 10, 10, 0.15)";
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
}

// --- Contact form: simple feedback ---
function initContactForm() {
  const form = document.querySelector(".contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = "Message Sent";
    btn.style.background = "#0a0a0a";
    setTimeout(() => {
      btn.textContent = originalText;
      form.reset();
    }, 2000);
  });
}

// --- Highlight active nav item based on current page ---
function highlightActiveNav() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navItems = document.querySelectorAll(".nav-item");

  navItems.forEach((item) => {
    const href = item.getAttribute("href");
    if (href === currentPage) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
}
