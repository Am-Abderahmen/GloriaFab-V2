# GloriaFab — Site Web V1

Site web premium multilingue pour **GloriaFab**, atelier de confection textile en Tunisie.

> **V1 — Site statique.** Pas de base de données, pas d'administration, pas de connexion, pas d'e-commerce, pas de panier, pas de formulaire de contact.

---

## Table des matières

1. [Vue d'ensemble du projet](#1-vue-densemble-du-projet)
2. [Stack technique](#2-stack-technique)
3. [Structure des dossiers](#3-structure-des-dossiers)
4. [Installation locale](#4-installation-locale)
5. [Commandes de développement](#5-commandes-de-développement)
6. [Commandes de production](#6-commandes-de-production)
7. [Comment modifier le contenu](#7-comment-modifier-le-contenu)
8. [Remplacer les images placeholder](#8-remplacer-les-images-placeholder)
9. [Recommandations performance](#9-recommandations-performance)
10. [Recommandations SEO](#10-recommandations-seo)
11. [Déploiement](#11-déploiement)
12. [V2 — Évolutions prévues](#12-v2--évolutions-prévues)

---

## 1. Vue d'ensemble du projet

GloriaFab V1 est un site vitrine statique. Son rôle est de présenter l'entreprise, son histoire, son savoir-faire et ses réalisations. Il ne vend pas de produits en ligne.

**Pages :**
| Route FR | Route EN | Route IT | Contenu |
|---|---|---|---|
| `/fr` | `/en` | `/it` | Accueil |
| `/fr/about` | `/en/about` | `/it/about` | À propos / Histoire |
| `/fr/realisations` | `/en/realisations` | `/it/realisations` | Portfolio |
| `/fr/contact` | `/en/contact` | `/it/contact` | Contact |

La langue par défaut est le **français**. La racine `/` redirige automatiquement vers `/fr`.

---

## 2. Stack technique

| Élément | Technologie | Version |
|---|---|---|
| Framework | Next.js (App Router) | 16.x |
| Langage | TypeScript | 5.x |
| Style | Tailwind CSS | 4.x |
| Animations | Framer Motion | 12.x |
| Internationalisation | next-intl | 4.x |
| Polices | @fontsource (auto-hébergé) | 5.x |
| Icônes | lucide-react | 1.x |

Les polices sont **auto-hébergées** via `@fontsource`. Elles ne font aucun appel réseau vers Google Fonts à la construction ou à l'exécution.

---

## 3. Structure des dossiers

```
gloriafab/
│
├── app/                          # Next.js App Router
│   ├── globals.css               # Styles globaux + design tokens
│   ├── layout.tsx                # Layout racine (shell minimal)
│   ├── page.tsx                  # Redirection / → /fr
│   └── [locale]/                 # Routes multilingues (fr, en, it)
│       ├── layout.tsx            # Layout par locale : html, body, polices, metadata
│       ├── page.tsx              # Page d'accueil
│       ├── about/
│       │   ├── page.tsx          # Page À propos (server)
│       │   └── AboutContent.tsx  # Contenu À propos (client)
│       ├── realisations/
│       │   ├── page.tsx          # Page Réalisations (server)
│       │   └── RealisationsContent.tsx  # Filtres + grille + modal (client)
│       └── contact/
│           ├── page.tsx          # Page Contact (server)
│           └── ContactContent.tsx # Contenu Contact (client)
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx            # Navigation, logo, language switcher
│   │   └── Footer.tsx            # Pied de page
│   ├── sections/                 # Sections de la page d'accueil
│   │   ├── HeroSection.tsx
│   │   ├── PresentationSection.tsx
│   │   ├── FeaturedRealisations.tsx
│   │   ├── ProcessSection.tsx
│   │   └── CTASection.tsx
│   └── ui/
│       └── SocialIcons.tsx       # Icônes SVG LinkedIn, Facebook, Instagram
│
├── data/                         # Données structurées — modifier ici
│   ├── site.ts                   # Email, téléphone, adresse, réseaux sociaux
│   └── realisations.ts           # Toutes les réalisations du portfolio
│
├── i18n/
│   ├── routing.ts                # Définition des locales (fr, en, it)
│   └── request.ts                # Configuration next-intl
│
├── messages/                     # Traductions — modifier ici
│   ├── fr.json                   # Français
│   ├── en.json                   # Anglais
│   └── it.json                   # Italien
│
├── proxy.ts                      # Proxy Next.js 16 (routage multilingue)
├── next.config.ts                # Configuration Next.js
├── tailwind.config.ts            # (géré via @import "tailwindcss" dans globals.css)
├── tsconfig.json                 # Configuration TypeScript
│
└── public/
    ├── favicon.ico
    ├── fonts/                    # (réservé — utiliser @fontsource via node_modules)
    ├── images/
    │   └── realisations/         # ← Placer ici les vraies photos GloriaFab
    └── videos/
        └── hero-textile.mp4      # ← Placer ici la vidéo hero (à décommenter)
```

---

## 4. Installation locale

**Prérequis :** Node.js 18 ou supérieur.

```bash
# 1. Cloner ou extraire le projet
cd gloriafab

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev
```

Le site s'ouvre sur **http://localhost:3000** et redirige automatiquement vers `/fr`.

URLs disponibles en local :
- http://localhost:3000/fr
- http://localhost:3000/en
- http://localhost:3000/it

---

## 5. Commandes de développement

```bash
npm run dev      # Serveur de développement avec hot-reload
npm run lint     # Vérification ESLint (0 erreur, 0 warning attendu)
npx tsc --noEmit # Vérification TypeScript uniquement
```

---

## 6. Commandes de production

```bash
npm run build    # Construit l'application optimisée dans .next/
npm run start    # Lance le serveur de production (après build)
```

Le build produit des pages server-rendered (SSR) pour chaque locale. Le site peut être déployé sur n'importe quel hébergeur compatible Next.js.

---

## 7. Comment modifier le contenu

### 7.1 — Coordonnées et réseaux sociaux

Modifier **`data/site.ts`** :

```typescript
export const siteConfig = {
  email:    "contact@gloriafab.com",    // ← Remplacer
  phone:    "+216 XX XXX XXX",          // ← Remplacer
  whatsapp: "+216XXXXXXXX",             // ← Numéro WhatsApp sans espaces ni +
  address: {
    line1:     "El Guettar",
    line2:     "Gafsa, Tunisie",        // ← Adresse exacte à compléter
    mapsUrl:   "https://maps.google.com/...",   // ← URL Google Maps
    mapsEmbed: "https://www.google.com/maps/embed?...", // ← URL embed
  },
  social: {
    linkedin:  "https://www.linkedin.com/company/gloriafab",  // ← Remplacer
    facebook:  "https://www.facebook.com/gloriafab",          // ← Remplacer
    instagram: "https://www.instagram.com/gloriafab",         // ← Remplacer
  },
};
```

### 7.2 — Textes et traductions

Les textes sont dans **`messages/`** :
- `messages/fr.json` → Français
- `messages/en.json` → Anglais
- `messages/it.json` → Italien

Structure JSON par page :

```
nav          → Navigation et CTA principal
footer       → Pied de page
home         → Page d'accueil
about        → Page À propos
realisations → Page Portfolio
contact      → Page Contact
```

Modifier une traduction : trouver la clé dans `fr.json`, puis mettre à jour la même clé dans `en.json` et `it.json`.

### 7.3 — Réalisations (portfolio)

Modifier **`data/realisations.ts`** pour ajouter, modifier ou supprimer des réalisations.

**Modèle d'une réalisation :**

```typescript
{
  id: "nom-unique-kebab-case",   // Identifiant unique, ex: "chemise-lin-homme"
  name: "Nom affiché",           // Nom de la pièce
  category: "vetements",         // vetements | lingerie | travail | sport | uniformes
  audience: "homme",             // homme | femme | enfant | unisexe
  description: "Description...", // Texte affiché dans la popup
  material: "100% Lin",          // Optionnel — masqué si vide
  usage: "Casual / Fashion",     // Optionnel — masqué si vide
  customizable: true,            // true | false
  images: [                      // 1 à 4 images maximum
    "/images/realisations/photo1.webp",
    "/images/realisations/photo2.webp",
  ],
  featured: true,                // true = affiché sur la page d'accueil
}
```

**Règles :**
- Maximum 4 images par réalisation.
- Les champs `material`, `usage`, `customizable` sont optionnels. Si vide, ils n'apparaissent pas dans la popup.
- Seules les réalisations avec `featured: true` apparaissent sur la page d'accueil (maximum 6 affichées).

### 7.4 — Images

Placer les images dans **`public/images/realisations/`** et référencer le chemin dans `data/realisations.ts` :

```typescript
images: ["/images/realisations/nom-du-fichier.webp"]
```

**Format recommandé :** WebP (meilleure compression, support universel).  
**Résolution recommandée :** 800 × 1067 px (ratio 3:4, portrait).  
**Poids recommandé :** moins de 200 Ko par image.

### 7.5 — Vidéo hero

1. Placer la vidéo dans **`public/videos/`** :
   - `public/videos/hero-textile.mp4` (format principal)
   - `public/videos/hero-textile.webm` (recommandé pour Chrome/Firefox)

2. Dans **`components/sections/HeroSection.tsx`** :
   - Supprimer le bloc `<div>` avec l'image placeholder (lignes marquées `PLACEHOLDER HERO IMAGE`)
   - Décommenter le bloc `<video>` (lignes marquées `HERO VIDEO`)

**Paramètres vidéo recommandés :**
- Codec : H.264 pour MP4, VP9 pour WebM
- Résolution : 1920 × 1080 px maximum
- CRF : 28 (bonne qualité / poids)
- Durée : 20–40 secondes en boucle
- Poids cible : 10–25 Mo

### 7.6 — Google Maps embed

1. Aller sur [maps.google.com](https://maps.google.com), trouver l'adresse exacte.
2. Cliquer **Partager** → **Intégrer une carte** → Copier l'URL de l'`<iframe>`.
3. Dans **`data/site.ts`**, remplacer la valeur de `mapsEmbed`.
4. Dans **`app/[locale]/contact/ContactContent.tsx`**, repérer le commentaire `Uncomment when you have a real embed URL` et décommenter la balise `<iframe>`.

---

## 8. Remplacer les images placeholder

Toutes les images actuelles sont des **placeholders Unsplash** à remplacer avant la mise en ligne.

**Où chercher :**

```bash
grep -r "unsplash.com" components/ app/ data/
```

**Fichiers contenant des images placeholder :**

| Fichier | Rôle |
|---|---|
| `data/realisations.ts` | Photos de toutes les réalisations |
| `components/sections/HeroSection.tsx` | Image hero de fond |
| `components/sections/PresentationSection.tsx` | Photo atelier |
| `app/[locale]/about/AboutContent.tsx` | Photos El Guettar + atelier GloriaFab |

**Procédure :**
1. Préparer les vraies photos en WebP (outil recommandé : [Squoosh](https://squoosh.app)).
2. Les déposer dans `public/images/realisations/` ou `public/images/`.
3. Remplacer l'URL Unsplash par le chemin local : `/images/nom-du-fichier.webp`.

---

## 9. Recommandations performance

- **Format images** : WebP ou AVIF. Éviter PNG et JPEG non compressés.
- **Poids images** : viser moins de 200 Ko par image, moins de 500 Ko pour le hero.
- **Vidéo hero** : ne pas dépasser 25 Mo. Utiliser ffmpeg pour compresser.
- **Lazy loading** : activé par défaut sur toutes les images via Next.js.
- **Animations** : toutes les animations Framer Motion utilisent `transform` et `opacity` — compatibles GPU, pas de reflow.
- **Polices** : auto-hébergées via `@fontsource`, pas de requête externe.

Commande ffmpeg recommandée pour compresser la vidéo :
```bash
ffmpeg -i input.mp4 -vcodec libx264 -crf 28 -vf scale=1920:-2 -movflags +faststart output.mp4
```

---

## 10. Recommandations SEO

- Chaque page a ses propres `title` et `description` dans son fichier `page.tsx`.
- Les balises `lang` sont correctement définies par locale (`fr`, `en`, `it`).
- La structure H1/H2 est respectée sur chaque page.
- Ajouter les balises OpenGraph image (`og:image`) dans chaque `generateMetadata()` avant la mise en ligne.
- Ajouter un fichier `app/sitemap.ts` pour générer un sitemap XML automatique.
- Toujours renseigner les attributs `alt` sur les vraies images.

**Mots-clés cibles :**
- textile manufacturing Tunisia
- garment manufacturing Tunisia
- confection textile Tunisie
- clothing production partner
- fashion manufacturing Tunisia
- atelier de confection Tunisie

---

## 11. Déploiement

Le projet produit une application Next.js standard. Il peut être déployé sur **n'importe quel hébergeur compatible Next.js**.

### Prérequis généraux

- Node.js 18 ou supérieur sur le serveur.
- La commande `npm run build` doit s'exécuter sans erreur.
- Le serveur doit lancer `npm run start` (port 3000 par défaut) ou être configuré pour servir le dossier `.next/`.

### Déploiement générique (tout hébergeur)

```bash
# 1. Construire le projet
npm run build

# 2. Lancer en production
npm run start
```

Le serveur expose l'application sur le port `3000`. Configurer un reverse proxy (nginx, Caddy, Apache) pour exposer ce port via HTTPS.

### Hébergeurs compatibles (exemples)

Le projet a été testé pour fonctionner sans modification avec :

- **Vercel** — déploiement automatique depuis GitHub, zero configuration.
- **Netlify** — compatible Next.js via l'adaptateur `@netlify/next`.
- **Render** — Node.js web service, `npm run build && npm run start`.
- **Railway** — Node.js, configuration automatique.
- **DigitalOcean App Platform** — Node.js, `npm run build`.
- **Serveur VPS** (Ubuntu, Debian) — Node.js + PM2 + nginx.

> Quel que soit l'hébergeur, configurer les DNS du domaine selon les instructions du fournisseur choisi. Les enregistrements DNS varient (A, CNAME, ALIAS) selon l'hébergeur.

### VPS avec PM2 + nginx (exemple)

```bash
# Sur le serveur
npm install
npm run build
npm install -g pm2
pm2 start npm --name "gloriafab" -- start
pm2 save

# nginx — exemple de configuration
server {
  listen 80;
  server_name gloriafab.com www.gloriafab.com;

  location / {
    proxy_pass http://localhost:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
  }
}
```

### Variables d'environnement

Ce projet V1 n'a pas de variables d'environnement requises.  
Si nécessaire, créer un fichier `.env.local` à la racine (ne pas le committer) :

```env
# V1 : aucune variable requise
# V2 : compléter ici (base de données, clé API maps, etc.)
```

---

## 12. V2 — Évolutions prévues

Ces fonctionnalités sont prévues pour V2 et ne font pas partie du scope V1 :

| Fonctionnalité | Description |
|---|---|
| **Panel d'administration** | Interface pour gérer les réalisations sans modifier le code |
| **Base de données** | Stockage dynamique des réalisations (ex : PostgreSQL, SQLite) |
| **Upload d'images** | Ajout / suppression de photos depuis l'admin |
| **Réalisations dynamiques** | Chargement depuis la base de données, pagination |
| **Certifications** | Section certifications affichée dynamiquement si données disponibles |
| **Sitemap XML** | Généré automatiquement via `app/sitemap.ts` |
| **Visionneuse 360°** | Visualisation produit interactive (Three.js ou pannellum) |
| **Blog / Articles** | Si besoin éditorial ultérieur |

---

## Aide rapide

| Besoin | Fichier à modifier |
|---|---|
| Changer email / téléphone | `data/site.ts` |
| Modifier un texte | `messages/fr.json` (puis en.json, it.json) |
| Ajouter une réalisation | `data/realisations.ts` |
| Ajouter des photos | `public/images/realisations/` |
| Activer la vidéo hero | `components/sections/HeroSection.tsx` |
| Ajouter Google Maps | `data/site.ts` + `ContactContent.tsx` |
| Modifier les réseaux sociaux | `data/site.ts` |
