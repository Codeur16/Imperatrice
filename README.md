# L'Impératrice Restaurant

Un site web élégant et moderne pour le restaurant L'Impératrice, construit avec React, Vite, et Tailwind CSS.

## 🚀 Démarrage Rapide

### Prérequis
- Node.js (version 14 ou supérieure)
- npm ou yarn

### Installation

1. **Cloner ou télécharger le projet**
```bash
cd Imperatrice
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Lancer le serveur de développement**
```bash
npm run dev
```

Le site sera accessible à `http://localhost:3000`

## 📦 Scripts Disponibles

- `npm run dev` - Démarre le serveur de développement (port 3000)
- `npm run build` - Crée une version optimisée pour la production
- `npm run preview` - Affiche un aperçu de la version de production

## 📁 Structure du Projet

```
src/
├── components/
│   ├── Header.jsx           - Navigation en-tête avec menu mobile
│   ├── HeroSection.jsx      - Section héroïque avec call-to-action
│   ├── MenuSection.jsx      - Affichage des plats et catégories
│   ├── ReservationSection.jsx - Formulaire de réservation
│   ├── TeamSection.jsx      - Section équipe/valeurs
│   ├── Footer.jsx           - Pied de page avec contact
│   └── ui/                  - Composants réutilisables
│       ├── button.jsx
│       ├── toast.jsx
│       ├── toaster.jsx
│       └── use-toast.js
├── lib/
│   └── utils.js             - Utilitaires
├── App.jsx                  - Composant principal
├── main.jsx                 - Point d'entrée
└── index.css                - Styles Tailwind CSS
```

## ✨ Fonctionnalités

### Navigation
- Menu responsive avec navigation fluide
- Smooth scrolling vers les sections
- Menu mobile pour les petits écrans

### Section Héroïque
- Image de fond impactante
- Animations au chargement
- Call-to-action pour réservations

### Menu
- Présentation élégante des plats
- Catégories organisées (entrées, plats, desserts)
- Images de plats avec hover effects
- Descriptions détaillées

### Réservation
- Formulaire complet et intuitif
- Validation des données
- Intégration WhatsApp pour notifications
- Stockage local des réservations
- Notifications toast

### Section Équipe
- Présentation des valeurs du restaurant
- Icônes significatives

### Contact
- Informations de contact
- QR Code pour Facebook
- Liens réseaux sociaux

## 🎨 Design

- **Palette de couleurs** : Or (#d4af37) et noir (#0a0a0a)
- **Polices** : 
  - Cinzel (titres)
  - Montserrat (corps de texte)
- **Animations** : Framer Motion pour effets fluides
- **Responsive** : Design adapté à tous les écrans

## 📱 Technologies

- **React 19** - Framework UI
- **Vite** - Build tool ultra-rapide
- **Tailwind CSS** - Framework CSS utility-first
- **Framer Motion** - Animations
- **Radix UI** - Composants primitifs accessibles
- **Lucide React** - Icônes
- **React Helmet** - Gestion des métadonnées

## 🔧 Configuration

### Vite (`vite.config.js`)
- Alias `@` pour imports simplifiés
- Port 3000 par défaut
- Support React via plugin officiel

### Tailwind (`tailwind.config.js`)
- Couleurs personnalisées avec variables CSS
- Animations personnalisées

### PostCSS (`postcss.config.js`)
- Tailwind CSS
- Autoprefixer

## 💾 Stockage des Données

Les réservations sont stockées localement dans le navigateur :
- Clé localStorage : `reservations`
- Format : Array d'objets de réservation
- Envoi également via WhatsApp

## 📞 Intégration WhatsApp

Le formulaire de réservation envoie automatiquement un message WhatsApp à :
`+32491251453`

Les réservations incluent :
- Nom complet
- Email
- Téléphone
- Date et heure
- Nombre de personnes

## 🚀 Déploiement

Pour déployer en production :

```bash
npm run build
```

Cela génère un dossier `dist/` prêt pour être hébergé.

## 📄 Licence

© 2025 L'Impératrice. Tous droits réservés.

## 🐛 Dépannage

### Port 3000 déjà utilisé
Modifiez le port dans `vite.config.js` ou utilisez :
```bash
npm run dev -- --port 3001
```

### Images ne se chargent pas
Vérifiez les URLs des images dans les composants. Elles utilisent actuellement Hostinger CDN.

### Réservations ne s'enregistrent pas
Vérifiez que le localStorage est activé dans votre navigateur.

## 📬 Support

Pour toute question ou problème, veuillez contacter :
- Téléphone : 069 21 55 67
- Adresse : 121 b rue des maux, 7500 Tournai
