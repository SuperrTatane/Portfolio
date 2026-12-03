# Portfolio BTS SIO SLAM

## Structure

```
portfolio/
├── index.html          ← page principale (toutes les sections)
├── projets/
│   ├── modele/index.html   ← modèle de fiche réalisation (dossier à copier)
│   └── agence/index.html   ← une fiche = un dossier (adresse : /projets/agence/, sans .html)
├── css/style.css       ← tout le design (couleurs dans :root)
├── js/main.js          ← menu mobile, filtre des projets, lien actif
└── assets/             ← tes fichiers : cv.pdf, photo.jpg, captures, tableau-synthese.pdf
```

## Personnaliser

1. Ouvre `index.html` et cherche `À MODIFIER` : remplace les textes d'exemple.
2. Mets dans `assets/` : `cv.pdf`, `photo.jpg`, `tableau-synthese.pdf` et tes captures.
3. Pour chaque réalisation : copie le dossier `projets/modele/` (ex. `projets/mon-projet/`), remplis son `index.html`,
   puis copie une carte `<article class="project-card">` dans `index.html` avec le lien `projets/mon-projet/`.
4. Couleur principale : change `--primary` en haut de `css/style.css`.

## Mettre en ligne gratuitement (GitHub Pages)

1. Crée un compte sur github.com.
2. Crée un dépôt public nommé `ton-pseudo.github.io`.
3. Envoie le **contenu** du dossier `portfolio` à la racine du dépôt
   (bouton « Add file → Upload files », ou avec Git) :
   ```
   git init
   git add .
   git commit -m "Premier envoi du portfolio"
   git branch -M main
   git remote add origin https://github.com/ton-pseudo/ton-pseudo.github.io.git
   git push -u origin main
   ```
4. Dans le dépôt : **Settings → Pages → Source : Deploy from a branch → main / (root)**.
5. Après une à deux minutes, ton site est en ligne sur `https://ton-pseudo.github.io`.

Chaque `git push` met le site à jour automatiquement.

## Maintenance

### Workflow à chaque modification
1. Ouvre le dossier dans VS Code, lance **Live Server** (clic droit sur `index.html` → *Open with Live Server*).
2. Fais ta modification (Prettier formate le code à l'enregistrement).
3. Vérifie la checklist ci-dessous.
4. `git add .` → `git commit -m "Ajout réalisation : gestion des stocks"` → `git push`.

### Checklist avant mise en ligne
- [ ] Tous les liens marchent (menu, fiches, CV, GitHub, tableau de synthèse)
- [ ] Rendu correct sur mobile (F12 → icône téléphone)
- [ ] Pas d'erreur dans la console (F12 → Console)
- [ ] HTML valide sur https://validator.w3.org
- [ ] Pas de faute d'orthographe (soulignées par l'extension)
- [ ] Images compressées (moins de 300 Ko, via https://squoosh.app)

### Bonnes pratiques
- **Un commit = un changement** avec un message clair (« Ajout… », « Correction… », « Mise à jour… »).
- **Couleurs et espacements** : seulement via les variables `:root` de `style.css`.
- **Nouvelle réalisation** : toujours partir du dossier `projets/modele/`.
- **Noms de fichiers** : minuscules, sans espaces ni accents (`projets/gestion-stock/`).

### Routine
- **Après chaque projet ou stage** : ajouter la fiche réalisation + mettre à jour le tableau de synthèse.
- **Chaque semaine** : ajouter les articles de veille retenus.
- **Avant l'épreuve** : relire tout le site, passer la checklist complète, mettre le CV à jour.
