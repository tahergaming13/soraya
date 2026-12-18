/* ============================================================
   SOURA Studio DZ — CONFIG À REMPLIR PAR LE PROPRIÉTAIRE
   Remplace les valeurs ci-dessous par les vrais liens/numéro.
   ============================================================ */
const CONFIG = {
  // Numéro WhatsApp au format international, sans + ni espaces. Ex : "2135XXXXXXXX"
  whatsappNumber: "213000000000", // TODO: vrai numéro WhatsApp
  messenger: "https://m.me/soura.studio.dz", // TODO: vrai lien Messenger
  instagram: "https://instagram.com/soura.studio.dz", // TODO: confirmer le handle
  facebook: "https://facebook.com/soura.studio.dz", // TODO: confirmer le handle
};
/* ============================================================ */

(function () {
  // Wire contact buttons from CONFIG (single source of truth).
  document.querySelectorAll("[data-contact]").forEach((el) => {
    const kind = el.getAttribute("data-contact");
    if (kind === "whatsapp") {
      const pack = el.getAttribute("data-pack");
      const text = pack
        ? `Salam, je veux commander une vidéo IA — formule ${pack}. Je vous envoie mes photos.`
        : "Salam, je veux une vidéo IA pour mon produit. Je vous envoie mes photos.";
      el.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
    } else if (CONFIG[kind]) {
      el.href = CONFIG[kind];
    }
    el.target = "_blank";
    el.rel = "noopener";
  });

  // Scroll reveal.
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // Demo cards: if a demo file is not there yet, show the "bientôt" note
  // instead of a broken player. Dropping assets/demo-*.mp4 in later just works.
  document.querySelectorAll("video[data-demo]").forEach((video) => {
    const note = video.parentElement.querySelector(".soon");
    const markMissing = () => { if (note) note.hidden = false; };
    video.addEventListener("error", markMissing, true);
    const source = video.querySelector("source");
    if (source) source.addEventListener("error", markMissing);
    video.addEventListener("play", () => {
      // Pause the other demos so sound never overlaps.
      document.querySelectorAll("video[data-demo]").forEach((v) => { if (v !== video) v.pause(); });
    });
  });

  // Respect reduced motion / data saving for the hero background.
  const hero = document.querySelector(".hero-video");
  if (hero && (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      (navigator.connection && navigator.connection.saveData))) {
    hero.removeAttribute("autoplay");
    hero.pause();
  }
})();
