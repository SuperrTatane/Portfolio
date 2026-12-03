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
