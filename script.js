document.documentElement.classList.add("js-ready");

document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const backToTopLinks = document.querySelectorAll(".back-top");
  if (backToTopLinks.length) {
    const updateBackToTopVisibility = () => {
      const isVisible = window.scrollY > 240;
      backToTopLinks.forEach((link) => link.classList.toggle("is-visible", isVisible));
    };

    window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
    updateBackToTopVisibility();
  }

  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    const themeColor = document.querySelector('meta[name="theme-color"]');
    const storageKey = "ajoyananda-portfolio-theme";
    const applyTheme = (theme) => {
      const isDark = theme === "dark";
      document.documentElement.dataset.theme = theme;
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.setAttribute("title", isDark ? "Switch to light mode" : "Switch to dark mode");
      themeToggle.innerHTML = `<i class="fa-solid ${isDark ? "fa-sun" : "fa-moon"}" aria-hidden="true"></i>`;
      if (themeColor) themeColor.content = isDark ? "#0f172a" : "#f4f7fc";
    };

    let theme = "dark";
    try {
      const savedTheme = localStorage.getItem(storageKey);
      if (savedTheme === "light" || savedTheme === "dark") theme = savedTheme;
    } catch (error) {
      console.warn("Unable to read the saved theme preference.", error);
    }

    applyTheme(theme);
    themeToggle.addEventListener("click", () => {
      theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(theme);
      try {
        localStorage.setItem(storageKey, theme);
      } catch (error) {
        console.warn("Unable to save the theme preference.", error);
      }
    });
  }

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
      navLinks.classList.toggle("is-open", !isOpen);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        navLinks.classList.remove("is-open");
      });
    });
  }

  const youtubeVideos = [
    "https://www.youtube.com/shorts/DKl1Pkiyhjo",
    "https://www.youtube.com/shorts/ZbJ7utN4lXQ",
  ];
  const instagramReels = [
    "https://www.instagram.com/reel/DOGwDxQgcz_/",
    "https://www.instagram.com/reel/DNsQ7Th4tul/",
  ];
  const chooseRandom = (items) => items[Math.floor(Math.random() * items.length)];

  const youtubePreview = document.getElementById("youtube-preview-link");
  const youtubeAction = document.getElementById("youtube-preview-action");
  const youtubeThumbnail = document.getElementById("youtube-preview-thumbnail");

  if (youtubePreview && youtubeAction && youtubeThumbnail) {
    const selectedVideo = chooseRandom(youtubeVideos);
    const videoId = new URL(selectedVideo).pathname.split("/").filter(Boolean).pop();
    youtubePreview.href = selectedVideo;
    youtubeAction.href = selectedVideo;
    youtubeThumbnail.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  }

  const instagramPreview = document.getElementById("instagram-preview-link");
  const instagramAction = document.getElementById("instagram-preview-action");
  const instagramEmbed = document.getElementById("instagram-preview-embed");

  if (instagramPreview && instagramAction && instagramEmbed) {
    const selectedReel = new URL(chooseRandom(instagramReels));
    const embedUrl = new URL(selectedReel);
    embedUrl.pathname = `${embedUrl.pathname.replace(/\/+$/, "")}/embed/`;
    embedUrl.search = "";
    embedUrl.hash = "";

    instagramPreview.href = selectedReel.href;
    instagramAction.href = selectedReel.href;
    instagramEmbed.src = embedUrl.href;

    const instagramMedia = instagramEmbed.parentElement;
    const fitInstagramPreview = () => {
      const availableWidth = instagramMedia.clientWidth;
      if (!availableWidth) return;

      const frameWidth = Math.max(326, Math.min(540, availableWidth));
      const scale = Math.min(1, availableWidth / frameWidth);
      const frameHeight = 400;

      instagramEmbed.style.width = `${frameWidth}px`;
      instagramEmbed.style.height = `${frameHeight}px`;
      instagramEmbed.style.left = `${Math.max(0, (availableWidth - frameWidth * scale) / 2)}px`;
      instagramEmbed.style.transform = `scale(${scale})`;
      instagramMedia.style.aspectRatio = "auto";
      instagramMedia.style.height = `${frameHeight * scale}px`;
      instagramMedia.style.minHeight = "0";
    };

    fitInstagramPreview();
    if ("ResizeObserver" in window) {
      new ResizeObserver(fitInstagramPreview).observe(instagramMedia);
    } else {
      window.addEventListener("resize", fitInstagramPreview);
    }
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const typedTarget = document.getElementById("typed-role");

  if (!prefersReducedMotion && window.Typed && typedTarget) {
    new Typed(typedTarget, {
      strings: ["Data Analyst", "Python Developer", "Problem Solver"],
      typeSpeed: 55,
      backSpeed: 30,
      backDelay: 7000,
      loop: true,
      smartBackspace: true,
    });
  } else if (typedTarget) {
    typedTarget.textContent = "Data Analyst";
  }

  if (!prefersReducedMotion && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    const projectCounter = document.querySelector(".about-stat .stat-number");
    if (projectCounter) {
      const targetCount = Number(projectCounter.dataset.count);
      if (Number.isFinite(targetCount)) {
        const counter = { value: 0 };
        gsap.to(counter, {
          value: targetCount,
          duration: 1.2,
          ease: "power2.out",
          onUpdate: () => {
            projectCounter.textContent = String(Math.round(counter.value)).padStart(2, "0");
          },
          onComplete: () => {
            projectCounter.textContent = String(targetCount).padStart(2, "0");
          },
          scrollTrigger: {
            trigger: projectCounter,
            start: "top 88%",
            once: true,
          },
        });
      }
    }

    const heroCopy = document.querySelector(".hero-copy");
    if (heroCopy) {
      gsap.fromTo(heroCopy,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", clearProps: "transform" }
      );
    }

    const heroVisual = document.querySelector(".hero-visual");
    if (heroVisual) {
      gsap.fromTo(heroVisual,
        { opacity: 0, y: 24, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 1, delay: 0.12, ease: "power3.out", clearProps: "transform" }
      );
    }

    gsap.utils.toArray(".reveal").forEach((element) => {
      gsap.fromTo(element,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          immediateRender: false,
          clearProps: "transform",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            once: true,
          },
        }
      );
    });
  } else {
    document.querySelectorAll(".reveal, .hero-copy, .hero-visual").forEach((element) => {
      element.style.opacity = "1";
      element.style.transform = "none";
    });
  }
});
