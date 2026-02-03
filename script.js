document.addEventListener("DOMContentLoaded", () => {
  // ---------- DARK MODE ----------
  const toggleBtn = document.getElementById("themeToggle");
  const labelEl = document.querySelector(".theme-label");
  const iconWrap = document.querySelector(".theme-icon");

  // 1) Appliquer le thème sauvegardé (ou celui du système si rien n'est sauvegardé)
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  } else if (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    document.body.classList.add("dark");
  }

  function updateLabel() {
    const isDark = document.body.classList.contains("dark");
    if (labelEl) labelEl.textContent = isDark ? "Mode clair" : "Mode sombre";
    if (toggleBtn) toggleBtn.setAttribute("aria-label", isDark ? "Activer le mode clair" : "Activer le mode sombre");
  }

  updateLabel();

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");

      // 2) Sauvegarder le choix
      localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");

      // 3) Mettre à jour le texte
      updateLabel();

      // 4) Petit pop sur l’icône (optionnel mais sympa)
      if (iconWrap) {
        iconWrap.classList.remove("pop");
        void iconWrap.offsetWidth; // relance l'anim
        iconWrap.classList.add("pop");
      }
    });
  }

  // ---------- SCROLL REVEAL ----------
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    reveals.forEach((el) => observer.observe(el));
  }
});
