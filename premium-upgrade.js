
/* =====================================================
   HASHORATECH — PREMIUM INTERACTION ENGINE
   Cinematic effects, particles, GSAP and interactions
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {

  "use strict";

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const finePointer = window.matchMedia(
    "(pointer: fine)"
  ).matches;

  /* -------------------------------------
     1. SCROLL PROGRESS BAR
  ------------------------------------- */

  const progress = document.createElement("div");
  progress.id = "ht-progress";
  document.body.appendChild(progress);

  let scrollTicking = false;

  function updateProgress() {
    const maxScroll =
      document.documentElement.scrollHeight -
      window.innerHeight;

    const percentage = maxScroll > 0
      ? (window.scrollY / maxScroll) * 100
      : 0;

    progress.style.width = percentage + "%";
    scrollTicking = false;
  }

  window.addEventListener("scroll", () => {
    if (!scrollTicking) {
      requestAnimationFrame(updateProgress);
      scrollTicking = true;
    }
  }, { passive: true });

  updateProgress();


  /* -------------------------------------
     2. MOUSE FOLLOWING GOLDEN LIGHT
  ------------------------------------- */

  const glow = document.createElement("div");
  glow.id = "ht-cursor-glow";
  document.body.appendChild(glow);

  if (!reduceMotion && finePointer) {

    let mouseX = innerWidth / 2;
    let mouseY = innerHeight / 2;

    let glowX = mouseX;
    let glowY = mouseY;

    window.addEventListener("mousemove", event => {
      mouseX = event.clientX;
      mouseY = event.clientY;
    }, { passive: true });

    function animateGlow() {

      glowX += (mouseX - glowX) * 0.09;
      glowY += (mouseY - glowY) * 0.09;

      glow.style.left = glowX + "px";
      glow.style.top = glowY + "px";

      requestAnimationFrame(animateGlow);
    }

    animateGlow();
  }


  /* -------------------------------------
     3. GOLD PARTICLE BACKGROUND
  ------------------------------------- */

  if (!reduceMotion) {

    const canvas = document.createElement("canvas");
    canvas.id = "ht-particles";

    document.body.prepend(canvas);

    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    let particles = [];

    function resizeCanvas() {

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        1.5
      );

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      canvas.style.width = width + "px";
      canvas.style.height = height + "px";

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(
        85,
        Math.floor(width / 17)
      );

      particles = Array.from(
        { length: count },
        () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.6 + .4,
          speed: Math.random() * .32 + .08,
          alpha: Math.random() * .55 + .15,
          phase: Math.random() * Math.PI * 2
        })
      );
    }

    function drawParticles() {

      ctx.clearRect(0, 0, width, height);

      particles.forEach(particle => {

        particle.y -= particle.speed;
        particle.phase += .01;

        if (particle.y < -5) {
          particle.y = height + 5;
          particle.x = Math.random() * width;
        }

        const alpha =
          particle.alpha *
          (.75 + .25 * Math.sin(particle.phase));

        ctx.beginPath();

        ctx.arc(
          particle.x,
          particle.y,
          particle.radius,
          0,
          Math.PI * 2
        );

        ctx.fillStyle =
          `rgba(214,179,106,${alpha})`;

        ctx.fill();
      });

      if (!document.hidden) {
        requestAnimationFrame(drawParticles);
      }
    }

    resizeCanvas();

    window.addEventListener(
      "resize",
      resizeCanvas,
      { passive: true }
    );

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        drawParticles();
      }
    });

    drawParticles();
  }


  /* -------------------------------------
     4. INTERACTIVE CARD SPOTLIGHT
  ------------------------------------- */

  if (finePointer) {

    const cards = document.querySelectorAll(
      ".home-service-card, " +
      ".home-project-card, " +
      ".service-card, " +
      ".pricing-card"
    );

    cards.forEach(card => {

      card.addEventListener("mousemove", event => {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        card.style.setProperty(
          "--ht-mouse-x",
          x + "px"
        );

        card.style.setProperty(
          "--ht-mouse-y",
          y + "px"
        );
      });

    });
  }


  /* -------------------------------------
     5. MAGNETIC BUTTON EFFECT
  ------------------------------------- */

  if (!reduceMotion && finePointer) {

    const buttons = document.querySelectorAll(
      ".primary-btn, .secondary-btn"
    );

    buttons.forEach(button => {

      button.addEventListener("pointermove", event => {
        const rect = button.getBoundingClientRect();
        const dx = event.clientX - rect.left - rect.width / 2;
        const dy = event.clientY - rect.top - rect.height / 2;
        button.style.setProperty("--ht-mx", (dx * .10) + "px");
        button.style.setProperty("--ht-my", (dy * .10) + "px");
      });

      button.addEventListener("pointerleave", () => {
        button.style.setProperty("--ht-mx", "0px");
        button.style.setProperty("--ht-my", "0px");
      });

    });
  }


  /* -------------------------------------
     6. SIGNATURE BUTTON INTERACTIONS
     Safe additive effects; original click actions stay intact.
  ------------------------------------- */
  const signatureButtons = document.querySelectorAll(
    ".primary-btn, .secondary-btn, .contact-whatsapp-btn, button[type='submit']"
  );

  signatureButtons.forEach(button => {
    if (button.dataset.htEnhanced === "true") return;
    button.dataset.htEnhanced = "true";

    const liquid = document.createElement("span");
    liquid.className = "ht-btn-liquid";
    liquid.setAttribute("aria-hidden", "true");
    button.appendChild(liquid);

    ["ht-btn-glass","ht-btn-edge","ht-btn-spark"].forEach(className => {
      const layer = document.createElement("span");
      layer.className = className;
      layer.setAttribute("aria-hidden", "true");
      button.appendChild(layer);
    });

    if (!reduceMotion && finePointer) {
      button.addEventListener("pointermove", event => {
        const rect = button.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const nx = x / rect.width - .5;
        const ny = y / rect.height - .5;
        button.style.setProperty("--ht-lx", x + "px");
        button.style.setProperty("--ht-ly", y + "px");
        button.style.setProperty("--ht-mx", (nx * 5) + "px");
        button.style.setProperty("--ht-my", (ny * 4) + "px");
        button.style.setProperty("--ht-rx", (-ny * 4) + "deg");
        button.style.setProperty("--ht-ry", (nx * 5) + "deg");
      });
      button.addEventListener("pointerleave", () => {
        button.style.setProperty("--ht-mx", "0px");
        button.style.setProperty("--ht-my", "0px");
        button.style.setProperty("--ht-rx", "0deg");
        button.style.setProperty("--ht-ry", "0deg");
        button.style.setProperty("--ht-lx", "50%");
        button.style.setProperty("--ht-ly", "50%");
      });
    }

    button.addEventListener("click", event => {
      if (reduceMotion) return;
      const rect = button.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.className = "ht-btn-ripple";
      ripple.setAttribute("aria-hidden", "true");
      ripple.style.setProperty("--ht-ripple-x", (event.clientX ? event.clientX - rect.left : rect.width / 2) + "px");
      ripple.style.setProperty("--ht-ripple-y", (event.clientY ? event.clientY - rect.top : rect.height / 2) + "px");
      button.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
    });
  });


  /* -------------------------------------
     6. GSAP CINEMATIC HERO ANIMATION
  ------------------------------------- */

  if (!reduceMotion && window.gsap) {

    const gsap = window.gsap;

    gsap.from(".section-tag", {
      opacity: 0,
      y: 22,
      duration: .8,
      ease: "power3.out",
      delay: .1
    });

    gsap.from(
      ".home-hero h1, " +
      ".about-hero h1, " +
      ".services-hero h1, " +
      ".portfolio-hero h1, " +
      ".pricing-hero h1, " +
      ".contact-hero h1, " +
      ".founder-hero h1",
      {
        opacity: 0,
        y: 65,
        filter: "blur(10px)",
        duration: 1.2,
        ease: "power4.out",
        delay: .2,
        clearProps: "filter"
      }
    );

    gsap.from(".hero-actions", {
      opacity: 0,
      y: 25,
      duration: .9,
      delay: .65,
      ease: "power3.out"
    });

    gsap.from(".hero-brand-logo", {
      opacity: 0,
      scale: .8,
      duration: 1.2,
      delay: .1,
      ease: "back.out(1.5)"
    });

    /* ScrollTrigger animations */

    if (window.ScrollTrigger) {

      gsap.registerPlugin(window.ScrollTrigger);

      gsap.utils.toArray(
        ".home-service-card, " +
        ".home-project-card, " +
        ".service-card, " +
        ".pricing-card"
      ).forEach((card, index) => {

        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 92%",
            once: true
          },

          opacity: 0,
          y: 45,
          duration: .8,
          delay: (index % 3) * .08,
          ease: "power3.out"
        });

      });
    }
  }


  /* -------------------------------------
     7. PAGE LOAD CLASS
  ------------------------------------- */

  document.body.classList.add("ht-ready");

  console.log(
    "%c HASHORATECH ",
    "background:#d6b36a;color:#080807;font-size:18px;font-weight:bold;padding:8px;"
  );

  console.log(
    "Innovate. Design. Dominate."
  );

});
