// =========================================================
// PORTFOLIO BTS SIO SLAM – Scripts
// =========================================================

// 1. Menu burger (mobile) : ouvre/ferme la liste des liens
const toggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (toggle && navLinks) {
  toggle.addEventListener("click", () => {
    const ouvert = navLinks.classList.toggle("open");
    toggle.setAttribute("aria-expanded", ouvert);
  });

  // Referme le menu quand on clique sur un lien
  navLinks.querySelectorAll("a").forEach((lien) => {
    lien.addEventListener("click", () => {
      navLinks.classList.remove("open");
      toggle.setAttribute("aria-expanded", false);
    });
  });
}

// 2. Ombre sous le menu quand on fait défiler la page
const header = document.querySelector(".header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 10);
});

// 3. Filtre des réalisations (Tous / En formation / En stage)
//    + seulement 2 projets affichés, le bouton "Voir tous les projets" montre le reste
const boutonsFiltre = document.querySelectorAll(".filter");
const projets = document.querySelectorAll(".project-card");
const boutonTout = document.getElementById("voir-tout");
const NB_PROJETS_VISIBLES = 2;
let toutAfficher = false;

function majProjets() {
  const filtre = document.querySelector(".filter.active")?.dataset.filter || "tous";
  let rang = 0;
  projets.forEach((projet) => {
    const bonType = filtre === "tous" || projet.dataset.type === filtre;
    projet.classList.toggle("hidden", !bonType);
    if (bonType) rang++;
    projet.classList.toggle("replie", bonType && !toutAfficher && rang > NB_PROJETS_VISIBLES);
  });
  if (boutonTout) {
    boutonTout.parentElement.hidden = rang <= NB_PROJETS_VISIBLES;
    boutonTout.textContent = toutAfficher ? "Voir moins de projets" : `Voir tous les projets (${rang})`;
    boutonTout.setAttribute("aria-expanded", toutAfficher);
  }
}

boutonsFiltre.forEach((bouton) => {
  bouton.addEventListener("click", () => {
    boutonsFiltre.forEach((b) => b.classList.remove("active"));
    bouton.classList.add("active");
    majProjets();
  });
});

if (boutonTout) {
  boutonTout.addEventListener("click", () => {
    toutAfficher = !toutAfficher;
    majProjets();
    if (!toutAfficher) document.getElementById("realisations").scrollIntoView();
  });
}
majProjets();

// 4. Lien actif dans le menu selon la section visible à l'écran
const sections = document.querySelectorAll("main section[id]");
const liensMenu = document.querySelectorAll(".nav-links a");

if (sections.length && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entrees) => {
      entrees.forEach((entree) => {
        if (entree.isIntersecting) {
          liensMenu.forEach((lien) => {
            lien.classList.toggle("active", lien.getAttribute("href") === "#" + entree.target.id);
          });
        }
      });
    },
    { rootMargin: "-50% 0px -50% 0px" } // la section au milieu de l'écran
  );
  sections.forEach((section) => observer.observe(section));
}

// 5. Animation d'arrivée : on retient qu'elle a été vue, puis on retire l'écran
const intro = document.querySelector(".intro");
if (intro) {
  sessionStorage.setItem("introVue", "1");
  setTimeout(() => intro.remove(), 1700);
}

// Clic sur le logo : on oublie que l'animation a été vue et on recharge l'accueil
const logo = document.querySelector(".nav-logo");
if (logo) {
  logo.addEventListener("click", (e) => {
    e.preventDefault();
    sessionStorage.removeItem("introVue");
    // Sur l'accueil : recharge la page sans "#..." ; sur une fiche projet : retourne à l'accueil
    location.href = intro || document.querySelector(".hero")
      ? location.pathname.replace(/index\.html$/, "")
      : logo.getAttribute("href");
  });
}

// 6. Année automatique dans le pied de page
const annee = document.getElementById("annee");
if (annee) annee.textContent = new Date().getFullYear();

// 7. Agrandir les images des projets (petite icône loupe → image en grand)
//    Fonctionne sur les cartes de l'accueil, l'image de couverture et la galerie des fiches.
const imagesZoom = document.querySelectorAll(".project-card .project-img img, .project-cover, .gallery img");

if (imagesZoom.length) {
  // La visionneuse (créée une seule fois)
  const visionneuse = document.createElement("dialog");
  visionneuse.className = "visionneuse";
  visionneuse.innerHTML = `
    <button class="visionneuse-fermer" aria-label="Fermer">&times;</button>
    <button class="visionneuse-nav precedent" aria-label="Image précédente">&#8249;</button>
    <figure>
      <img alt="">
      <figcaption></figcaption>
    </figure>
    <button class="visionneuse-nav suivant" aria-label="Image suivante">&#8250;</button>`;
  document.body.appendChild(visionneuse);

  const grandeImage = visionneuse.querySelector("img");
  const legende = visionneuse.querySelector("figcaption");
  const boutonsNav = visionneuse.querySelectorAll(".visionneuse-nav");
  let groupe = [];
  let position = 0;

  function afficher(index) {
    position = (index + groupe.length) % groupe.length;
    const img = groupe[position];
    grandeImage.src = img.currentSrc || img.src;
    grandeImage.alt = img.alt;
    const fig = img.closest("figure");
    legende.textContent = fig?.querySelector("figcaption")?.textContent || img.alt;
    grandeImage.classList.remove("apparait");
    void grandeImage.offsetWidth; // relance l'animation
    grandeImage.classList.add("apparait");
  }

  function ouvrir(img) {
    // Les images d'une même galerie défilent ensemble, sinon l'image est seule
    const galerie = img.closest(".gallery");
    groupe = galerie ? [...galerie.querySelectorAll("img")] : [img];
    boutonsNav.forEach((b) => (b.hidden = groupe.length < 2));
    afficher(groupe.indexOf(img));
    visionneuse.showModal();
    document.documentElement.classList.add("sans-defilement");
  }

  visionneuse.addEventListener("close", () => document.documentElement.classList.remove("sans-defilement"));
  visionneuse.querySelector(".visionneuse-fermer").addEventListener("click", () => visionneuse.close());
  visionneuse.querySelector(".precedent").addEventListener("click", () => afficher(position - 1));
  visionneuse.querySelector(".suivant").addEventListener("click", () => afficher(position + 1));
  // Clic à côté de l'image : on ferme
  visionneuse.addEventListener("click", (e) => {
    if (e.target === visionneuse || e.target.tagName === "FIGURE") visionneuse.close();
  });
  // Flèches du clavier (Échap ferme déjà tout seul)
  visionneuse.addEventListener("keydown", (e) => {
    if (groupe.length < 2) return;
    if (e.key === "ArrowLeft") afficher(position - 1);
    if (e.key === "ArrowRight") afficher(position + 1);
  });

  // Une icône loupe sur chaque image
  imagesZoom.forEach((img) => {
    let cadre = img.parentElement;
    if (!cadre.classList.contains("project-img")) {
      // Image seule : on l'entoure d'un cadre pour placer l'icône dessus
      cadre = document.createElement("div");
      cadre.className = "zoom-cadre";
      img.before(cadre);
      cadre.appendChild(img);
    }
    const bouton = document.createElement("button");
    bouton.className = "zoom-btn";
    bouton.type = "button";
    bouton.setAttribute("aria-label", "Agrandir l'image");
    bouton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
    bouton.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      ouvrir(img);
    });
    cadre.appendChild(bouton);
    // Dans les fiches, cliquer sur l'image elle-même l'agrandit aussi
    if (cadre.classList.contains("zoom-cadre")) img.addEventListener("click", () => ouvrir(img));
  });
}

// 8. La bulle bleue de l'accueil suit doucement la souris
const panneauAccueil = document.querySelector(".hero-content");
if (panneauAccueil && window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
  panneauAccueil.addEventListener("mousemove", (e) => {
    const r = panneauAccueil.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;   // de -0.5 à 0.5
    const y = (e.clientY - r.top) / r.height - 0.5;
    panneauAccueil.style.setProperty("--bx", `${(x * 40).toFixed(1)}px`);
    panneauAccueil.style.setProperty("--by", `${(y * 40).toFixed(1)}px`);
  });
  panneauAccueil.addEventListener("mouseleave", () => {
    panneauAccueil.style.setProperty("--bx", "0px");
    panneauAccueil.style.setProperty("--by", "0px");
  });
}

/* ---------- Aperçu du CV ---------- */
(() => {
  const modale = document.querySelector(".cv-modale");
  const bouton = document.querySelector("[data-cv]");
  if (!modale || !bouton || typeof modale.showModal !== "function") return;

  bouton.addEventListener("click", (e) => {
    e.preventDefault();
    modale.showModal();
    document.documentElement.classList.add("sans-defilement");
  });
  modale.addEventListener("close", () => document.documentElement.classList.remove("sans-defilement"));
  modale.querySelector(".cv-fermer").addEventListener("click", () => modale.close());
  modale.addEventListener("click", (e) => { if (e.target === modale) modale.close(); });
})();
