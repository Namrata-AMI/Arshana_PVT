// navbar




const navbar = document.querySelector(".arshana-navbar");

if (navbar) {
    const handleNavbarScroll = () => {
        navbar.classList.toggle("is-scrolled", window.scrollY > 60);
    };

    window.addEventListener("scroll", handleNavbarScroll, {
        passive: true
    });

    handleNavbarScroll();
}


















// why choose us //


document.addEventListener("DOMContentLoaded", () => {
    const section = document.querySelector(".arshana-why-section");

    if (!section || !window.gsap || !window.ScrollTrigger) return;

    gsap.registerPlugin(ScrollTrigger);

    const image = section.querySelector(".why-central-image");
    const cards = gsap.utils.toArray(section.querySelectorAll(".why-card"));

    if (!image || !cards.length) return;

    gsap.set(image, {
        autoAlpha: 0,
        scale: 0.82,
        y: 25,
        filter: "blur(8px)"
    });

    cards.forEach((card, index) => {
        const total = cards.length;
        const angle = Math.PI - (index / (total - 1)) * Math.PI;
        const radius = 200;

        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        gsap.set(card, {
            autoAlpha: 0,
            x: -x,
            y: radius,
            scale: 0.75,
            rotation: (index - (total - 1) / 2) * 4,
            filter: "blur(6px)",
            transformOrigin: "center center"
        });
    });

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: section,
            start: "top 70%",
            once: true
        }
    });

    // Faster image reveal
    tl.to(image, {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.85,
        ease: "power3.out"
    });

    // Faster card entrance
    cards.forEach((card, index) => {
        tl.to(card, {
            autoAlpha: 1,
            x: 0,
            y: 0,
            scale: 1,
            rotation: 0,
            filter: "blur(0px)",
            duration: 0.6,
            ease: "back.out(1.5)"
        }, `-=${index === 0 ? 0 : 0.42}`);
    });
});








/* =========================================
   ARSHANA — HERO STATISTICS COUNT-UP
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const statNumbers = document.querySelectorAll(
        ".arshana-hero .hero-stat-card h2"
    );

    statNumbers.forEach((number) => {

        const originalText = number.textContent.trim();
        const match = originalText.match(/^(\d+)(.*)$/);

        // Skip values that are not numeric
        if (!match) return;

        const targetValue = parseInt(match[1], 10);
        const suffix = match[2];

        const duration = 1800;
        let startTime = null;

        number.textContent = "0" + suffix;

        function animateCounter(timestamp) {

            if (!startTime) startTime = timestamp;

            const elapsed = timestamp - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Smooth ease-out animation
            const easedProgress = 1 - Math.pow(1 - progress, 3);

            const currentValue = Math.floor(
                easedProgress * targetValue
            );

            number.textContent = currentValue + suffix;

            if (progress < 1) {
                requestAnimationFrame(animateCounter);
            } else {
                number.textContent = originalText;
            }
        }

        requestAnimationFrame(animateCounter);

    });

});












////// text animation ///////////


document.addEventListener("DOMContentLoaded", () => {

    if (!window.gsap || !window.ScrollTrigger || !window.SplitText) {
        console.warn("GSAP animation libraries are not loaded.");
        return;
    }

    gsap.registerPlugin(ScrollTrigger, SplitText);

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;


    /* =========================================
       1. REUSABLE HEADING REVEAL
    ========================================= */

    function revealHeading(element, options = {}) {
        if (!element) return;

        const split = SplitText.create(element, {
            type: "lines,words",
            mask: "lines",
            wordsClass: "arshana-heading-word"
        });

        gsap.from(split.words, {
            yPercent: 115,
            opacity: 0,
            duration: options.duration || 1.15,
            stagger: options.stagger || 0.055,
            ease: "power4.out",
            delay: options.delay || 0,

            scrollTrigger: options.trigger ? {
                trigger: options.trigger,
                start: options.start || "top 78%",
                once: true
            } : undefined
        });

        return split;
    }


    /* =========================================
       2. HERO — CINEMATIC TEXT REVEAL
    ========================================= */

    const hero = document.querySelector(".arshana-hero");

    if (hero) {

        const heroHeading = hero.querySelector(
            ".hero-heading-area h1"
        );

        const heroLabel = hero.querySelector(".hero-top-label");
        const heroDescription = hero.querySelector(
            ".hero-description-area p"
        );
        const heroSideLabel = hero.querySelector(".hero-side-label");
        const heroButton = hero.querySelector(".hero-secondary-btn");
        const heroBottom = hero.querySelector(".hero-bottom-line");
        const featureCard = hero.querySelector(".hero-feature-card");

        // Main heading
        if (heroHeading) {
            const split = SplitText.create(heroHeading, {
                type: "lines,words",
                mask: "lines",
                wordsClass: "arshana-heading-word"
            });

            gsap.from(split.words, {
                yPercent: 120,
                opacity: 0,
                duration: 1.25,
                stagger: 0.07,
                ease: "power4.out",
                delay: 0.35
            });
        }

        // Top label
        gsap.from(heroLabel, {
            y: 20,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            delay: 0.2
        });

        // Right side label and paragraph
        gsap.from([heroSideLabel, heroDescription, heroButton], {
            y: 30,
            opacity: 0,
            duration: 1,
            stagger: 0.16,
            ease: "power3.out",
            delay: 0.9
        });

        // Bottom technical line
        gsap.from(heroBottom, {
            y: 25,
            opacity: 0,
            duration: 0.9,
            delay: 1.2,
            ease: "power3.out"
        });

        // Floating feature card
        gsap.from(featureCard, {
            y: 65,
            opacity: 0,
            scale: 0.96,
            duration: 1.2,
            delay: 1,
            ease: "power3.out"
        });
    }


    /* =========================================
       3. WHY CHOOSE US — HEADING
    ========================================= */

    const whySection = document.querySelector(
        ".arshana-why-section"
    );

    if (whySection) {

        const heading = whySection.querySelector(
            ".why-section-heading h2"
        );

        const eyebrow = whySection.querySelector(".why-eyebrow");
        const paragraph = whySection.querySelector(
            ".why-section-heading p"
        );

        revealHeading(heading, {
            trigger: whySection,
            start: "top 75%",
            stagger: 0.065
        });

        gsap.from([eyebrow, paragraph], {
            y: 25,
            opacity: 0,
            duration: 0.9,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: whySection,
                start: "top 75%",
                once: true
            }
        });
    }


    /* =========================================
       4. WHY CHOOSE US — IMAGE AND CARDS
    ========================================= */

    if (whySection) {

        const wrapper = whySection.querySelector(
            ".why-visual-wrapper"
        );

        const image = whySection.querySelector(
            ".why-central-image"
        );

        const cards = gsap.utils.toArray(
            whySection.querySelectorAll(".why-card")
        );

        if (wrapper && image && cards.length) {

            const timeline = gsap.timeline({
                scrollTrigger: {
                    trigger: wrapper,
                    start: "top 72%",
                    once: true
                }
            });

            // Image reveal
            gsap.set(image, {
                opacity: 0,
                scale: 0.88,
                y: 35,
                filter: "blur(12px)"
            });

            timeline.to(image, {
                opacity: 1,
                scale: 1,
                y: 0,
                filter: "blur(0px)",
                duration: 1.4,
                ease: "power3.out"
            });

            // Cards emerge from a common bottom-centre origin
            const wrapperRect = wrapper.getBoundingClientRect();

            cards.forEach((card, index) => {

                const cardRect = card.getBoundingClientRect();

                const originX =
                    wrapperRect.width / 2 -
                    (cardRect.left - wrapperRect.left) -
                    cardRect.width / 2;

                const originY =
                    wrapperRect.height -
                    (cardRect.top - wrapperRect.top) -
                    cardRect.height / 2;

                const direction = card.classList.contains(
                    "why-card-left"
                ) ? -1 : 1;

                gsap.set(card, {
                    opacity: 0,
                    x: originX,
                    y: originY,
                    scale: 0.72,
                    rotation: direction * 7,
                    filter: "blur(8px)"
                });

                timeline.to(card, {
                    opacity: 1,
                    x: 0,
                    y: 0,
                    scale: 1,
                    rotation: 0,
                    filter: "blur(0px)",
                    duration: 1,
                    ease: "power3.out"
                }, `-=${index === 0 ? 0 : 0.72}`);
            });

        }
    }


    /* =========================================
       5. WHY CHOOSE US — BOTTOM STATEMENT
    ========================================= */

    const whyBottom = document.querySelector(".why-bottom-line");

    if (whyBottom) {
        gsap.from(whyBottom.children, {
            y: 25,
            opacity: 0,
            stagger: 0.15,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
                trigger: whyBottom,
                start: "top 90%",
                once: true
            }
        });
    }


    /* =========================================
       6. CAPABILITIES — HEADING REVEAL
    ========================================= */

    const capability = document.querySelector(
        ".arshana-capability-section"
    );

    if (capability) {

        const heading = capability.querySelector(
            ".capability-content h2"
        );

        const eyebrow = capability.querySelector(
            ".capability-eyebrow"
        );

        revealHeading(heading, {
            trigger: capability,
            start: "top 75%",
            stagger: 0.065
        });

        gsap.from(eyebrow, {
            y: 25,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
                trigger: capability,
                start: "top 75%",
                once: true
            }
        });
    }


    /* =========================================
       7. CAPABILITIES — CONTENT SEQUENCE
    ========================================= */

    if (capability) {

        const highlight = capability.querySelector(
            ".capability-highlight"
        );

        const description = capability.querySelector(
            ".capability-description"
        );

        const button = capability.querySelector(
            ".capability-cta"
        );

        const mainImage = capability.querySelector(
            ".capability-main-image"
        );

        const sideItems = gsap.utils.toArray(
            capability.querySelectorAll(".capability-side-item")
        );

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: capability,
                start: "top 70%",
                once: true
            }
        });

        tl.from(highlight, {
            x: -45,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });

        tl.from(description, {
            y: 25,
            opacity: 0,
            duration: 0.85,
            ease: "power3.out"
        }, "-=0.55");

        tl.from(button, {
            y: 20,
            opacity: 0,
            duration: 0.75
        }, "-=0.45");

        // Main image reveal
        if (mainImage) {
            tl.from(mainImage, {
                scale: 0.92,
                opacity: 0,
                filter: "blur(10px)",
                duration: 1.2,
                ease: "power3.out"
            }, 0);
        }

        // Side detail tiles
        tl.from(sideItems, {
            x: 25,
            opacity: 0,
            stagger: 0.12,
            duration: 0.7,
            ease: "power3.out"
        }, "-=0.65");
    }


    /* =========================================
       8. CAPABILITIES — BOTTOM LINE
    ========================================= */

    const capabilityBottom = document.querySelector(
        ".capability-bottom"
    );

    if (capabilityBottom) {
        gsap.from(capabilityBottom.children, {
            y: 20,
            opacity: 0,
            stagger: 0.15,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
                trigger: capabilityBottom,
                start: "top 90%",
                once: true
            }
        });
    }


    /* =========================================
       9. REFRESH AFTER IMAGES LOAD
    ========================================= */

    window.addEventListener("load", () => {
        ScrollTrigger.refresh();
    });

});













// ==========================================
// ARSHANA — HERO IMAGE SLIDER
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const hero = document.querySelector(".arshana-hero");

    if (!hero) return;

    const slides = Array.from(
        hero.querySelectorAll(".hero-bg-image")
    );

    const prevButton = hero.querySelector(".hero-prev");
    const nextButton = hero.querySelector(".hero-next");
    const progress = hero.querySelector(".hero-progress-fill");
    const slideCount = hero.querySelector(".hero-slide-count");

    if (slides.length < 2) return;

    let currentIndex = 0;
    let sliderInterval;

    const duration = 1800;

    function showSlide(index) {

        currentIndex = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === currentIndex);
        });

        if (slideCount) {
            slideCount.textContent =
                `0${currentIndex + 1}`;
        }

        if (progress) {
            progress.style.transition = "none";
            progress.style.width = "0%";

            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    progress.style.transition =
                        `width ${duration}ms linear`;
                    progress.style.width = "100%";
                });
            });
        }
    }

    function nextSlide() {
        showSlide(currentIndex + 1);
    }

    function previousSlide() {
        showSlide(currentIndex - 1);
    }

    function startSlider() {
        clearInterval(sliderInterval);
        showSlide(currentIndex);

        sliderInterval = setInterval(nextSlide, duration);
    }

    nextButton?.addEventListener("click", () => {
        nextSlide();
        startSlider();
    });

    prevButton?.addEventListener("click", () => {
        previousSlide();
        startSlider();
    });

    startSlider();

});











































/////////////////////////////  about js //////////////////////////////





/* ==========================================
   ARSHANA — ABOUT PAGE ANIMATIONS
========================================== */

document.addEventListener("DOMContentLoaded", () => {
  const aboutPage = document.querySelector(".ar-about");

  // Do nothing on other pages
  if (!aboutPage) return;

  /* ------------------------------------------
     1. CARD AND SECTION REVEAL
  ------------------------------------------ */

  const revealElements = aboutPage.querySelectorAll(
    ".ar-stage-heading, .ar-floating-tabs, .ar-dashboard-grid .ar-card, .ar-stage-footer, .ar-about-end"
  );

  // Fallback for browsers without IntersectionObserver
  if (!("IntersectionObserver" in window)) {
    revealElements.forEach(element => {
      element.classList.add("is-visible");
    });
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;

        if (entry.target.matches(".ar-dashboard-grid .ar-card")) {
        entry.target.classList.add("ar-card-tilt-in");
        } else {
        entry.target.classList.add("is-visible");
        }          
        observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -30px 0px"
      }
    );

    revealElements.forEach(element => {
      element.classList.add("ar-reveal");
      revealObserver.observe(element);
    });

    // Activate reveal CSS after observer setup
    aboutPage.classList.add("ar-reveal-ready");
  }

  /* ------------------------------------------
     2. CLOSING HEADING LETTER ANIMATION
  ------------------------------------------ */

  const heading = aboutPage.querySelector(".ar-letter-heading");

  if (!heading) return;

  let letterIndex = 0;

  heading.querySelectorAll(".ar-line").forEach(line => {
    const text = line.textContent;
    line.textContent = "";

    [...text].forEach(char => {
      const letter = document.createElement("span");

      letter.className = "ar-letter";
      letter.textContent = char === " " ? "\u00A0" : char;
      letter.style.transitionDelay = `${letterIndex * 0.025}s`;

      line.appendChild(letter);
      letterIndex++;
    });
  });

  if (!("IntersectionObserver" in window)) {
    heading.classList.add("is-visible");
    return;
  }

  const headingObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        heading.classList.add("is-visible");
        observer.unobserve(heading);
      });
    },
    {
      threshold: 0.25
    }
  );

  headingObserver.observe(heading);
});





document.addEventListener("DOMContentLoaded", () => {

    const journey = document.querySelector(".ar-journey-section");

    if (!journey || !window.gsap || !window.ScrollTrigger) return;

    gsap.registerPlugin(ScrollTrigger);

    const yearPanel = journey.querySelector(".ar-journey-year");
    const description = journey.querySelector(".ar-journey-description");

    const year = journey.querySelector(".ar-journey-year h3");

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: journey,
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });

    tl.from(yearPanel, {
        x: -65,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    })
    .from(description, {
        x: 55,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    }, "-=0.65")
    .from(year, {
        y: 25,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out"
    }, "-=0.6");

});








/* =========================================
   ABOUT — CLOSING SECTION REVEAL
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const closingSection = document.querySelector(".ar-about-end");

    if (!closingSection) return;

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                closingSection.classList.add("is-visible");
                observer.unobserve(closingSection);
            }

        });

    }, {
        threshold: 0.2
    });

    observer.observe(closingSection);

});
















/////////////////////////////// services js ////////////////////////////////




/////////////////////////////// SERVICES JS ////////////////////////////////

document.addEventListener("DOMContentLoaded", () => {
  const page = document.querySelector(".ar-services");

  if (!page) return;

  // 1. Existing section reveal animations
  const revealElements = page.querySelectorAll(`
    .service-directory,
    .service-details,
    .service-detail-card,
    .service-process,
    .service-cta
  `);

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });


  // 2. PROCESS CARDS — CONTINUOUS BLUE HIGHLIGHT
  const processSection = page.querySelector(".service-process");
  const processCards = processSection
    ? Array.from(processSection.querySelectorAll(".process-step"))
    : [];

  if (processSection && processCards.length === 4) {
    // Sequence: 01 → 03 → 02 → 04
    const sequence = [0, 2, 1, 3];

    let currentIndex = 0;
    let blinkInterval = null;

    function showNextCard() {
      processCards.forEach(card => {
        card.classList.remove("blue-blink");
      });

      const activeCard = processCards[sequence[currentIndex]];
      activeCard.classList.add("blue-blink");

      currentIndex = (currentIndex + 1) % sequence.length;
    }

    function startBlink() {
      if (blinkInterval) return;

      showNextCard();

      blinkInterval = setInterval(showNextCard, 1100);
    }

    function stopBlink() {
      clearInterval(blinkInterval);
      blinkInterval = null;

      processCards.forEach(card => {
        card.classList.remove("blue-blink");
      });

      currentIndex = 0;
    }

    const processObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            startBlink();
          } else {
            stopBlink();
          }
        });
      },
      {
        threshold: 0.25
      }
    );

    processObserver.observe(processSection);
  }


  // 3. Smooth in-page navigation
  page.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = page.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  });
});












document.addEventListener("DOMContentLoaded", () => {

    const serviceOptions = document.querySelectorAll(".service-option");

    const activeImage = document.getElementById("activeServiceImage");
    const activeLabel = document.getElementById("activeServiceLabel");
    const activeNumber = document.getElementById("activeServiceNumber");
    const activeTitle = document.getElementById("activeServiceTitle");
    const activeDescription = document.getElementById("activeServiceDescription");

    if (!serviceOptions.length || !activeImage) return;

    serviceOptions.forEach((option) => {

        option.addEventListener("click", () => {

            // Update active button
            serviceOptions.forEach((item) => {
                item.classList.remove("active");
                item.setAttribute("aria-pressed", "false");
            });

            option.classList.add("active");
            option.setAttribute("aria-pressed", "true");

            // Get selected service information
            const number = option.dataset.number;
            const title = option.dataset.title;
            const label = option.dataset.label;
            const image = option.dataset.image;
            const alt = option.dataset.alt;
            const description = option.dataset.description;

            // Fade out old image
            activeImage.style.opacity = "0";
            activeImage.style.transform = "scale(1.03)";

            // Preload the new image before updating the panel
            const newImage = new Image();

            newImage.onload = () => {
                activeImage.src = image;
                activeImage.alt = alt;

                requestAnimationFrame(() => {
                    activeImage.style.opacity = "1";
                    activeImage.style.transform = "scale(1)";
                });
            };

            newImage.onerror = () => {
                activeImage.style.opacity = "1";
                activeImage.style.transform = "scale(1)";
            };

            newImage.src = image;

            // Update selected service details
            activeLabel.textContent = label;
            activeNumber.textContent = number;
            activeTitle.textContent = title;
            activeDescription.textContent = description;

        });

    });

});
















/////////////////////////////////project js//////////////////////////////////




document.addEventListener("DOMContentLoaded", () => {
  const page = document.querySelector(".ar-projects");
  if (!page) return;

  const revealItems = page.querySelectorAll(
    ".projects-overview-left, .projects-overview-right, .projects-section-heading, .projects-featured-image, .projects-featured-info, .projects-category-card, .projects-cta > *"
  );

  const imageItems = page.querySelectorAll(
    ".projects-hero-image, .projects-featured-image, .projects-category-card img"
  );

  revealItems.forEach((item, index) => {
    item.classList.add("project-reveal");

    if (item.classList.contains("projects-category-card")) {
      item.style.setProperty("--reveal-delay", `${(index % 2) * 120}ms`);
    }
  });

  imageItems.forEach(item => {
    item.classList.add("project-image-reveal");
  });

  if (!("IntersectionObserver" in window)) {
    page.querySelectorAll(".project-reveal, .project-image-reveal")
      .forEach(item => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("is-visible");
      obs.unobserve(entry.target);
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -35px 0px"
  });

  page.querySelectorAll(".project-reveal, .project-image-reveal")
    .forEach(item => observer.observe(item));
});


















//////////////////////// gallery js ///////////////////////




// =====================================================
// ARSHANA — HORIZONTAL GALLERY
// GSAP + ScrollTrigger
// =====================================================

document.addEventListener("DOMContentLoaded", () => {

    if (!window.gsap || !window.ScrollTrigger) {
        console.error("GSAP or ScrollTrigger is not loaded.");
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const section = document.querySelector(".gallery-horizontal-section");
    const sticky = document.querySelector(".gallery-horizontal-sticky");
    const track = document.querySelector(".gallery-track");
    const scenes = gsap.utils.toArray(".gallery-scene");

    if (!section || !sticky || !track || !scenes.length) {
        console.error("Gallery elements not found.");
        return;
    }

    const desktopQuery = window.matchMedia("(min-width: 901px)");

    let horizontalTween = null;

    // ---------------------------------------------
    // PROGRESS INDICATOR
    // ---------------------------------------------

    function updateProgress(progress) {

        const progressBar = document.querySelector(
            ".gallery-progress-line span"
        );

        const counter = document.querySelector(
            ".gallery-progress-count"
        );

        const total = scenes.length;

        const current = Math.min(
            total,
            Math.floor(progress * total) + 1
        );

        if (progressBar) {
            progressBar.style.width = `${progress * 100}%`;
        }

        if (counter) {
            counter.textContent =
                `${String(current).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
        }
    }


    // ---------------------------------------------
    // CLEAN PREVIOUS ANIMATION
    // ---------------------------------------------

    function destroyGallery() {

        if (horizontalTween) {

            horizontalTween.scrollTrigger?.kill();
            horizontalTween.kill();

            horizontalTween = null;
        }

        ScrollTrigger.getAll().forEach(trigger => {

            if (trigger.vars.id === "arshana-gallery") {
                trigger.kill();
            }

        });

        gsap.set(track, {
            clearProps: "transform"
        });

        section.style.height = "";
    }


    // ---------------------------------------------
    // SETUP GALLERY
    // ---------------------------------------------

    function setupGallery() {

        destroyGallery();

        // Mobile and tablet layout
        if (!desktopQuery.matches) {

            scenes.forEach((scene, index) => {

                scene.classList.toggle(
                    "is-active",
                    index === 0
                );

            });

            updateProgress(0);

            return;
        }


        // Calculate horizontal scroll distance
        const getDistance = () => {

            return Math.max(
                0,
                track.scrollWidth - sticky.clientWidth
            );

        };


        // Horizontal GSAP animation
        horizontalTween = gsap.to(track, {

            x: () => -getDistance(),

            ease: "none",

            scrollTrigger: {

                id: "arshana-gallery",

                trigger: section,

                start: "top top",

                end: () => `+=${getDistance()}`,

                pin: sticky,

                scrub: 1,

                invalidateOnRefresh: true,

                anticipatePin: 1,

                onUpdate: self => {

                    // Update progress
                    updateProgress(self.progress);


                    // Update active scene
                    const activeIndex = Math.min(
                        scenes.length - 1,
                        Math.floor(self.progress * scenes.length)
                    );

                    scenes.forEach((scene, index) => {

                        scene.classList.toggle(
                            "is-active",
                            index === activeIndex
                        );

                    });

                }

            }

        });

        ScrollTrigger.refresh();

    }


    // ---------------------------------------------
    // INITIALIZE
    // ---------------------------------------------

    setupGallery();


    // ---------------------------------------------
    // RESIZE HANDLING
    // ---------------------------------------------

    let resizeTimer;

    window.addEventListener("resize", () => {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(() => {

            setupGallery();

        }, 250);

    });


    // ---------------------------------------------
    // SCREEN SIZE CHANGE
    // ---------------------------------------------

    desktopQuery.addEventListener("change", setupGallery);


    // ---------------------------------------------
    // PAGE LOAD REFRESH
    // ---------------------------------------------

    window.addEventListener("load", () => {

        ScrollTrigger.refresh();

    });

});




















//////////////////////////////// blogs js ////////////////////////////////



document.addEventListener("DOMContentLoaded", () => {
  const revealItems = document.querySelectorAll(
    ".blogs-section-heading, .blogs-featured, .blogs-listing-heading, .blog-card, .blogs-newsletter"
  );

  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealItems.forEach((item) => {
    item.classList.add("reveal-up");
    observer.observe(item);
  });
});


const blogCards = document.querySelectorAll(".blog-card");

const blogObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15
  }
);

blogCards.forEach((card) => {
  blogObserver.observe(card);
});



















// foooter js //////////////////////

const footerYear = document.getElementById("footer-current-year");

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}