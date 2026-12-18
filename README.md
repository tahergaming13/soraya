# SOURA Studio DZ — Site démo

Site statique (HTML/CSS/JS, aucun build) prêt pour Vercel.
Tagline : « Vos photos deviennent des vidéos qui vendent. » — offre vidéo IA + script + voix off dès 3 000 DA.

## Avant de publier (obligatoire)
Ouvrir `script.js` et remplir le bloc `CONFIG` en haut du fichier :
- `whatsappNumber` : vrai numéro WhatsApp, format international sans `+` (ex. `2135XXXXXXXX`)
- `messenger`, `instagram`, `facebook` : vrais liens des pages (handle visé : `@soura.studio.dz`)

## Déployer sur Vercel
Option A — interface web :
1. Aller sur vercel.com → **Add New… → Project**
2. Importer le dépôt Git contenant ce dossier, ou glisser-déposer le dossier `03-website`
3. Framework Preset : **Other** — aucun build command, aucun output directory à changer (racine = ce dossier)
4. **Deploy**. Le site est en ligne sur l'URL `*.vercel.app`, puis brancher le domaine dans Settings → Domains.

Option B — CLI :
```bash
npm i -g vercel
cd 03-website
vercel        # déploiement de test
vercel --prod # production
```

## Ajouter les démos cosmétique / restaurant
Déposer les fichiers finaux dans `assets/` avec exactement ces noms — les cartes les liront automatiquement :
- `assets/demo-cosmetique.mp4`
- `assets/demo-restaurant.mp4`
(Optionnel : remplacer `assets/poster-cosmetique.jpg` / `assets/poster-restaurant.jpg` par une vraie image du film.)
Compresser avant dépôt, par ex. : `ffmpeg -i in.mp4 -vf scale=720:1280 -c:v libx264 -crf 25 -c:a aac -b:a 96k -movflags +faststart out.mp4`

## Fichiers
- `index.html` — page unique : hero vidéo, démos, offre, processus, niches, FAQ, CTA
- `styles.css` / `script.js` — design dark cinématique, animations au scroll, liens contact centralisés
- `assets/hero.mp4` (1,3 Mo, muet, boucle) + `hero-poster.jpg` — extrait du film Algéroise
- `assets/demo-patisserie.mp4` (6,3 Mo) + posters des 3 cartes, `logo.svg`
- `vercel.json` — cache long pour les assets, en-têtes de sécurité de base

## Test local
```bash
cd 03-website && python3 -m http.server 8000
# ouvrir http://localhost:8000
```
