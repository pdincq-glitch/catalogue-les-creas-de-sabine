# Catalogue Les Creas De Sabine

Projet **Next.js (App Router)** prêt pour déploiement sur **Vercel**.

## 🚀 Démarrer en local

```bash
npm install
npm run dev
```

Ouvrez http://localhost:3000

## 📦 Déployer sur Vercel (méthode simple)
1. Créez un dépôt GitHub et poussez ce dossier.
2. Allez sur https://vercel.com et importez le dépôt.
3. Vercel détecte Next.js automatiquement. Build et déploiement se lancent.
4. Votre lien public aura la forme : `https://votre-projet.vercel.app` (puis `/catalogue`).

## 🖼️ Images à placer dans `public/`
Copiez vos fichiers image dans le dossier `public/` avec ces noms :

- entete catalogue 2.png
- 1.jpg, 2.jpg, 3.jpg, 4.jpg, 5.jpg, 6.jpg, 7.jpg, 8.jpg, 9.jpg, 10.jpg, 11.jpg, 12.jpg, 13.jpg
- Designer (5).png

> Si les noms diffèrent, ajustez les chemins dans `data/produits.js` et dans `app/page.js` (image d'en-tête).

## 🧩 Structure
```
catalogue-les-creas-de-sabine
├─ app
│  ├─ page.js                # Accueil avec bouton animé
│  └─ catalogue
│     └─ page.js             # Grille produits + recherche
├─ components
│  └─ ui
│     ├─ button.jsx
│     ├─ input.jsx
│     └─ card.jsx
├─ data
│  └─ produits.js            # Données produits (basées sur vos photos)
├─ public                    # Placez vos images ici
├─ app
│  └─ globals.css            # Tailwind CSS
├─ package.json
├─ next.config.mjs
├─ postcss.config.js
├─ tailwind.config.js
└─ jsconfig.json
```

## 🔗 Routes
- `/` : page d'accueil
- `/catalogue` : catalogue interactif

## ✅ Conseils
- Personnalisez les couleurs Tailwind si besoin (`tailwind.config.js`).
- Remplacez les descriptions/prix dans `data/produits.js`.
- Ajoutez des pages détaillées produit via des routes dynamiques : `app/produit/[id]/page.js`.
