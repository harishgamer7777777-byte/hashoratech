/* HASHORATECH — BUTTON-ONLY INTERACTIONS
   No page, card, cursor, background, scroll, or content effects. */
document.addEventListener("DOMContentLoaded", () => {
  "use strict";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const buttons = document.querySelectorAll(
    ".primary-btn, .secondary-btn, .contact-whatsapp-btn, button[type='submit']"
  );

  buttons.forEach(button => {
    if (button.dataset.htButtonReady === "true") return;
    button.dataset.htButtonReady = "true";

    if (!reduceMotion && finePointer) {
      button.addEventListener("pointermove", event => {
        const rect = button.getBoundingClientRect();
        const dx = (event.clientX - rect.left - rect.width / 2) / rect.width;
        const dy = (event.clientY - rect.top - rect.height / 2) / rect.height;
        button.style.setProperty("--ht-button-x", (dx * 2.5).toFixed(2) + "px");
        button.style.setProperty("--ht-button-y", (dy * 2).toFixed(2) + "px");
      });
      button.addEventListener("pointerleave", () => {
        button.style.removeProperty("--ht-button-x");
        button.style.removeProperty("--ht-button-y");
      });
    }

    button.addEventListener("click", event => {
      if (reduceMotion) return;
      const rect = button.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.className = "ht-button-ripple";
      ripple.setAttribute("aria-hidden", "true");
      ripple.style.left = (event.clientX ? event.clientX - rect.left : rect.width / 2) + "px";
      ripple.style.top = (event.clientY ? event.clientY - rect.top : rect.height / 2) + "px";
      button.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
    });
  });
});